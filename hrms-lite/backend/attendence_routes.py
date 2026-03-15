from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from database import SessionLocal
import models, schemas

router = APIRouter()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.post("/attendance")
def mark_attendance(att: schemas.AttendanceCreate, db: Session = Depends(get_db)):

    # Check if employee exists
    emp = db.query(models.Employee).filter(
        models.Employee.employee_id == att.employee_id
    ).first()

    if not emp:
        raise HTTPException(status_code=404, detail="Employee not found")

    new_attendance = models.Attendance(**att.dict())

    db.add(new_attendance)
    db.commit()

    return {"message": "Attendance marked successfully"}

@router.get("/attendance/{emp_id}")
def get_attendance(emp_id: str, db: Session = Depends(get_db)):

    records = db.query(models.Attendance).filter(
        models.Attendance.employee_id == emp_id
    ).all()

    return records