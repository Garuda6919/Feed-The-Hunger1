
from fastapi import FastAPI, APIRouter, HTTPException, Depends
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pymongo.errors import DuplicateKeyError
from passlib.context import CryptContext
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List
from pathlib import Path
from datetime import datetime, timezone, timedelta
import os
import logging
import uuid
import jwt


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")


# MongoDB Connection
mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]


# JWT Configuration
JWT_SECRET_KEY = os.environ.get("JWT_SECRET_KEY")
JWT_ALGORITHM = os.environ.get("JWT_ALGORITHM", "HS256")
JWT_EXPIRATION_MINUTES = 60 * 24

if not JWT_SECRET_KEY:
    raise RuntimeError("JWT_SECRET_KEY is missing in .env file")


# Password Hashing
pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)

oauth2_scheme = OAuth2PasswordBearer(
    tokenUrl="/api/auth/token"
)


# Main Application
app = FastAPI()
api_router = APIRouter(prefix="/api")


# ==============================
# USER AUTHENTICATION MODELS
# ==============================

class UserRegister(BaseModel):
    name: str
    email: EmailStr
    password: str = Field(min_length=8)


class UserLogin(BaseModel):
    email: EmailStr
    password: str


class UserResponse(BaseModel):
    id: str
    name: str
    email: EmailStr
    role: str = "user"


class TokenResponse(BaseModel):
    access_token: str
    token_type: str
    user: UserResponse


# ==============================
# AUTHENTICATION FUNCTIONS
# ==============================

def hash_password(password: str):
    return pwd_context.hash(password)


def verify_password(plain_password: str, hashed_password: str):
    return pwd_context.verify(plain_password, hashed_password)


def create_access_token(user_id: str, email: str):
    expire = datetime.now(timezone.utc) + timedelta(
        minutes=JWT_EXPIRATION_MINUTES
    )

    payload = {
        "sub": user_id,
        "email": email,
        "exp": expire
    }

    return jwt.encode(
        payload,
        JWT_SECRET_KEY,
        algorithm=JWT_ALGORITHM
    )


async def get_current_user(token: str = Depends(oauth2_scheme)):

    credentials_error = HTTPException(
        status_code=401,
        detail="Invalid or expired token",
        headers={"WWW-Authenticate": "Bearer"}
    )

    try:
        payload = jwt.decode(
            token,
            JWT_SECRET_KEY,
            algorithms=[JWT_ALGORITHM]
        )

        user_id = payload.get("sub")

        if not user_id:
            raise credentials_error

    except jwt.InvalidTokenError:
        raise credentials_error

    user = await db.users.find_one(
        {"id": user_id},
        {"_id": 0, "password": 0}
    )

    if not user:
        raise credentials_error

    return user


# ==============================
# ADMIN AUTHENTICATION
# ==============================

async def get_current_admin(
    current_user: dict = Depends(get_current_user)
):

    if current_user.get("role") != "admin":
        raise HTTPException(
            status_code=403,
            detail="Admin access required"
        )

    return current_user


# ==============================
# USER REGISTER
# ==============================

@api_router.post("/auth/register", response_model=UserResponse)
async def register_user(input: UserRegister):

    email = input.email.lower()

    await db.users.create_index("email", unique=True)

    user = {
        "id": str(uuid.uuid4()),
        "name": input.name.strip(),
        "email": email,
        "password": hash_password(input.password),
        "role": "user",
        "timestamp": datetime.now(timezone.utc).isoformat()
    }

    if not user["name"]:
        raise HTTPException(
            status_code=400,
            detail="Name is required"
        )

    try:
        await db.users.insert_one(user)

    except DuplicateKeyError:
        raise HTTPException(
            status_code=400,
            detail="Email already registered"
        )

    return UserResponse(
        id=user["id"],
        name=user["name"],
        email=user["email"],
        role=user["role"]
    )


# ==============================
# USER LOGIN - FRONTEND JSON
# ==============================

@api_router.post("/auth/login", response_model=TokenResponse)
async def login_user(input: UserLogin):

    email = input.email.lower()

    user = await db.users.find_one(
        {"email": email}
    )

    if not user or not verify_password(
        input.password,
        user["password"]
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        user["id"],
        user["email"]
    )

    return {
        "access_token": access_token,
        "token_type": "bearer",
        "user": {
            "id": user["id"],
            "name": user["name"],
            "email": user["email"],
            "role": user.get("role", "user")
        }
    }


# ==============================
# SWAGGER LOGIN - FORM DATA
# ==============================

@api_router.post("/auth/token")
async def login_for_swagger(
    form_data: OAuth2PasswordRequestForm = Depends()
):

    email = form_data.username.lower()

    user = await db.users.find_one(
        {"email": email}
    )

    if not user or not verify_password(
        form_data.password,
        user["password"]
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        user["id"],
        user["email"]
    )

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }


# ==============================
# GET LOGGED-IN USER
# ==============================

@api_router.get("/auth/me", response_model=UserResponse)
async def get_my_profile(
    current_user: dict = Depends(get_current_user)
):

    return current_user


# ==============================
# STATUS MODELS
# ==============================

class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(
        default_factory=lambda: datetime.now(timezone.utc)
    )


class StatusCheckCreate(BaseModel):
    client_name: str


# ==============================
# DONATION MODELS
# ==============================

class Donation(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    organization: str = "Individual"
    contact: str
    foodDetails: str
    location: str
    date: str
    time: str
    timestamp: str = Field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )


class DonationCreate(BaseModel):
    name: str
    organization: str = "Individual"
    contact: str
    foodDetails: str
    location: str
    date: str
    time: str


class DonationUpdate(BaseModel):
    name: str
    organization: str = "Individual"
    contact: str
    foodDetails: str
    location: str
    date: str
    time: str


# ==============================
# FOOD REQUEST MODELS
# ==============================

class FoodRequest(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    organization: str
    contact: str
    foodType: str
    quantity: str
    location: str
    deliveryType: str = "Pickup"
    additionalInfo: str = ""
    timestamp: str = Field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )


class FoodRequestCreate(BaseModel):
    organization: str
    contact: str
    foodType: str
    quantity: str
    location: str
    deliveryType: str = "Pickup"
    additionalInfo: str = ""


class FoodRequestUpdate(BaseModel):
    organization: str
    contact: str
    foodType: str
    quantity: str
    location: str
    deliveryType: str = "Pickup"
    additionalInfo: str = ""


# ==============================
# CONTACT MESSAGE MODELS
# ==============================

class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: str
    subject: str
    message: str
    timestamp: str = Field(
        default_factory=lambda: datetime.now(timezone.utc).isoformat()
    )


class ContactMessageCreate(BaseModel):
    name: str
    email: str
    phone: str
    subject: str
    message: str


# ==============================
# ROOT API
# ==============================

@api_router.get("/")
async def root():
    return {"message": "Hello World"}


# ==============================
# STATUS APIs
# ==============================

@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):

    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc["timestamp"] = doc["timestamp"].isoformat()

    await db.status_checks.insert_one(doc)

    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():

    status_checks = await db.status_checks.find(
        {}, {"_id": 0}
    ).to_list(1000)

    for check in status_checks:
        if isinstance(check["timestamp"], str):
            check["timestamp"] = datetime.fromisoformat(
                check["timestamp"]
            )

    return status_checks


# ==============================
# DONATION APIs
# ==============================

@api_router.post("/donations", response_model=Donation)
async def create_donation(
    input: DonationCreate,
    current_user: dict = Depends(get_current_user)
):

    donation_obj = Donation(**input.model_dump())
    await db.donations.insert_one(donation_obj.model_dump())

    return donation_obj


@api_router.get("/donations", response_model=List[Donation])
async def get_donations():

    return await db.donations.find(
        {}, {"_id": 0}
    ).sort("timestamp", -1).to_list(1000)


@api_router.put("/donations/{donation_id}")
async def update_donation(
    donation_id: str,
    input: DonationUpdate,
    current_admin: dict = Depends(get_current_admin)
):

    result = await db.donations.update_one(
        {"id": donation_id},
        {"$set": input.model_dump()}
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Donation not found"
        )

    return {"message": "Donation updated successfully"}


@api_router.delete("/donations/{donation_id}")
async def delete_donation(
    donation_id: str,
    current_admin: dict = Depends(get_current_admin)
):

    result = await db.donations.delete_one(
        {"id": donation_id}
    )

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Donation not found"
        )

    return {"message": "Donation deleted successfully"}


# ==============================
# FOOD REQUEST APIs
# ==============================

@api_router.post("/requests", response_model=FoodRequest)
async def create_food_request(
    input: FoodRequestCreate,
    current_user: dict = Depends(get_current_user)
):

    request_obj = FoodRequest(**input.model_dump())
    await db.food_requests.insert_one(request_obj.model_dump())

    return request_obj


@api_router.get("/requests", response_model=List[FoodRequest])
async def get_food_requests():

    return await db.food_requests.find(
        {}, {"_id": 0}
    ).sort("timestamp", -1).to_list(1000)


@api_router.put("/requests/{request_id}")
async def update_food_request(
    request_id: str,
    input: FoodRequestUpdate,
    current_admin: dict = Depends(get_current_admin)
):

    result = await db.food_requests.update_one(
        {"id": request_id},
        {"$set": input.model_dump()}
    )

    if result.matched_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Food request not found"
        )

    return {"message": "Food request updated successfully"}


@api_router.delete("/requests/{request_id}")
async def delete_food_request(
    request_id: str,
    current_admin: dict = Depends(get_current_admin)
):

    result = await db.food_requests.delete_one(
        {"id": request_id}
    )

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Food request not found"
        )

    return {"message": "Food request deleted successfully"}


# ==============================
# CONTACT APIs
# ==============================

@api_router.post("/contact", response_model=ContactMessage)
async def create_contact_message(input: ContactMessageCreate):

    contact_obj = ContactMessage(**input.model_dump())
    await db.contact_messages.insert_one(contact_obj.model_dump())

    return contact_obj


@api_router.get(
    "/contact",
    response_model=List[ContactMessage]
)
async def get_contact_messages(
    current_admin: dict = Depends(get_current_admin)
):

    return await db.contact_messages.find(
        {}, {"_id": 0}
    ).sort("timestamp", -1).to_list(1000)


@api_router.delete("/contact/{message_id}")
async def delete_contact_message(
    message_id: str,
    current_admin: dict = Depends(get_current_admin)
):

    result = await db.contact_messages.delete_one(
        {"id": message_id}
    )

    if result.deleted_count == 0:
        raise HTTPException(
            status_code=404,
            detail="Contact message not found"
        )

    return {"message": "Contact message deleted successfully"}


# ==============================
# INCLUDE ROUTER
# ==============================

app.include_router(api_router)


# ==============================
# CORS CONFIGURATION
# ==============================

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get(
        "CORS_ORIGINS", "*"
    ).split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)


# ==============================
# LOGGING
# ==============================

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s"
)

logger = logging.getLogger(__name__)


# ==============================
# SHUTDOWN
# ==============================

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
