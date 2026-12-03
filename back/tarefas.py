from fastapi import APIRouter, HTTPException
from pydantic import BaseModel
from typing import List, Optional
from dotenv import load_dotenv
import os
from sqlalchemy import create_engine, Column, Integer, String, Boolean
from sqlalchemy.orm import declarative_base, sessionmaker

# Conexão com o banco
load_dotenv()
DATABASE_URL = os.getenv("DATABASE")
engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)
Base = declarative_base()

# Modelo de dados
class Tarefa(BaseModel):
    id: Optional[int] = None
    title: str
    completed: bool = False

# Modelo da tabela
class TarefaDB(Base):
    __tablename__ = "tarefas"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    completed = Column(Boolean, default=False)

# Criar tabelas
Base.metadata.create_all(bind=engine)

# Criar router
router = APIRouter()

# Rota para listar todas as tarefas
@router.get("/", response_model=List[Tarefa])
def listar_tarefas():
    db = SessionLocal()
    tarefas = db.query(TarefaDB).all()
    db.close()
    return tarefas

# Rota para criar tarefa
@router.post("/", response_model=Tarefa, status_code=201)
def criar_tarefa(tarefa: Tarefa):
    db = SessionLocal()
    nova = TarefaDB(**tarefa.dict())
    db.add(nova)
    db.commit()
    db.refresh(nova)
    db.close()
    return nova

# Buscar tarefa por ID
@router.get("/{tarefa_id}", response_model=Tarefa)
def obter_tarefa(tarefa_id: int):
    db = SessionLocal()
    tarefa = db.query(TarefaDB).filter(TarefaDB.id == tarefa_id).first()
    db.close()
    if tarefa:
        return tarefa
    raise HTTPException(status_code=404, detail="Tarefa não encontrada")

# Rota para alterar tarefa
@router.put("/{tarefa_id}", response_model=Tarefa)
def atualizar_tarefa(tarefa_id: int, tarefa_atualizada: Tarefa):
    db = SessionLocal()
    tarefa = db.query(TarefaDB).filter(TarefaDB.id == tarefa_id).first()
    if not tarefa:
        db.close()
        raise HTTPException(status_code=404, detail="Tarefa não encontrada")
    for key, value in tarefa_atualizada.dict().items():
        setattr(tarefa, key, value)
    db.commit()
    db.refresh(tarefa)
    db.close()
    return tarefa

# Rota para deletar tarefa
@router.delete("/{tarefa_id}", status_code=204)
def deletar_tarefa(tarefa_id: int):
    db = SessionLocal()
    tarefa = db.query(TarefaDB).filter(TarefaDB.id == tarefa_id).first()
    if not tarefa:
        db.close()
        raise HTTPException(status_code=404, detail="Tarefa não encontrada")
    db.delete(tarefa)
    db.commit()
    db.close()
    return
