from fastapi import FastAPI, HTTPException, status
from pydantic import BaseModel
from passlib.context import CryptContext
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI()

# Allow frontend to access the API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Vite dev server
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Setup bcrypt hashing context
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

# Temporary in-memory database
# In a real app, this would be a real database like PostgreSQL or MongoDB
fake_db = {
    # email: hashed password (password is 'hrpassword123')
    "hr@mnc.com": "$2b$12$EixZaYVK1fsbw1ZfbX3OXePaWxn96p36WQoeG6Lruj3vjPGga31lW" 
}

# --- Pydantic Models ---
class UserRegister(BaseModel):
    email: str
    password: str

class UserLogin(BaseModel):
    email: str
    password: str

# --- Helper Functions ---
def verify_password(plain_password, hashed_password):
    return pwd_context.verify(plain_password, hashed_password)

def get_password_hash(password):
    return pwd_context.hash(password)

# --- Routes ---

@app.post("/api/auth/register-hr", status_code=status.HTTP_201_CREATED)
async def register_hr(user: UserRegister):
    if user.email in fake_db:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email already registered"
        )
    
    # Hash the password with bcrypt
    hashed_password = get_password_hash(user.password)
    fake_db[user.email] = hashed_password
    
    return {"message": "HR account created successfully (hashed via bcrypt)"}

@app.post("/api/auth/login-hr")
async def login_hr(user: UserLogin):
    # Check if user exists
    if user.email not in fake_db:
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
        )
    
    hashed_password = fake_db[user.email]
    
    # Verify the password against the bcrypt hash
    if not verify_password(user.password, hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect email or password",
        )
    
    return {
        "message": "Login successful",
        "email": user.email,
        "token": "fake-jwt-token-12345" # In real app, return JWT token here
    }

@app.get("/")
async def root():
    return {"message": "MNC & Startup API is running. Bcrypt auth ready."}
