import { memo } from "react";
import StudentView from "@/components/student-view/StudentView";
import type { IData } from "@/types";
import { useStore } from "@/lib";

const Female = () => {
  const { students } = useStore()

  return (
    <div>
      <StudentView data={students?.filter((student: IData) => student.gender === 'female')} />
    </div>
  );
};

export default memo(Female);
