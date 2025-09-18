import Box from "@/components/ui/Box";
import Title from "@/components/ui/Title";
import { useStore } from "@/lib";
import { REGIONS } from "@/static";
import type { IData } from "@/types";
import { memo, useEffect, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

const initialState: IData = {
  id: -1,
  first_name: '',
  last_name: '',
  gender: '',
  region: ''
}

const CreateStudent = () => {
  const [formStudent, setFormStudent] = useState<IData>(initialState)
  const { setStudents, udpatingStudent, udpateStudent, updateStudents } = useStore()
  const navigate = useNavigate()

  useEffect(() => {
    if (udpatingStudent) {
      setFormStudent(udpatingStudent)
    }
  }, [udpatingStudent])

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (udpatingStudent) {
      updateStudents(formStudent)
      udpateStudent(null);
    } else {
      setStudents(formStudent)
    }

    setFormStudent(initialState)
    navigate('/students')
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { value, name } = e.target;
    setFormStudent((p) => ({ ...p, [name]: value }));
  }

  return (
    <div>
      <Box>
        <Title>Manage Student</Title>
      </Box>
      <Box>
        <div className="max-w-[600px] w-full">
          <Title className="mb-3">Create</Title>
          <form onSubmit={handleSubmit} action="">
            <input
              required
              name="first_name"
              value={formStudent.first_name}
              onChange={handleChange}
              type="text"
              className="w-full border rounded-xl h-10 indent-3 border-slate-200 mb-3"
              placeholder="first name"
            />
            <input
              required
              name="last_name"
              value={formStudent.last_name}
              onChange={handleChange}
              type="text"
              className="w-full border rounded-xl h-10 indent-3 border-slate-200 mb-3"
              placeholder="last name"
            />
            <select
              required
              name="gender"
              value={formStudent.gender}
              onChange={handleChange}
              className="w-full border rounded-xl h-10 indent-2 border-slate-200 mb-3"
            >
              <option value="" hidden>
                Gender
              </option>
              <option value="male">Male</option>
              <option value="Female">Female</option>
            </select>
            <select
              required
              name="region"
              value={formStudent.region}
              onChange={handleChange}
              className="w-full border rounded-xl h-10 indent-2 border-slate-200 mb-3"
            >
              <option value="" hidden>
                Region
              </option>
              {
                REGIONS?.map((region: string, index: number | string) => (
                  <option key={index} value={region}>
                    {region}
                  </option>
                ))
              }
            </select>
            <button className="w-full rounded-xl h-10 mb-3 bg-blue-500 text-white">
              {udpatingStudent ? 'Update' : 'Submit'}
            </button>
          </form>
        </div>
      </Box>
    </div>
  );
};

export default memo(CreateStudent);
