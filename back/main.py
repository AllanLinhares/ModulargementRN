from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from tarefas import router as tarefas_router
from login import router as login_router

app = FastAPI(title="Backend do rojeto")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # ou restrinja para ["http://localhost:19006"]
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Inclui as rotas de cada módulo
app.include_router(tarefas_router, prefix="/tarefas", tags=["Tarefas"])
app.include_router(login_router, prefix="/login", tags=["Autenticação"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8001, reload=True)
