import { memo } from "react";
import StudentView from "@/components/student-view/StudentView";
import { useStore } from "@/lib";

const All = () => {
  const { students } = useStore()

  return (
    <div>
      <StudentView data={students} />
    </div>
  );
};

export default memo(All);
