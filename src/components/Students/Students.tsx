'use client';

import useStudents from '@/hooks/useStudents';
import styles from './Students.module.scss';
import StudentInterface from '@/types/StudentInterface';
import Student from '@/components/Students/Student/Student';

const Students = (): React.ReactElement => {
  const { students, deleteStudentMutate } = useStudents();

  const onDeleteHandler = (id: number) => {
    deleteStudentMutate(id);
  };

  return (
    <div className={styles.Students}>
      {students.map((student: StudentInterface) => (
        <Student
          key={student.id}
          student={student}
          onDelete={onDeleteHandler} 
        />
      ))}
    </div>
  );
};

export default Students;