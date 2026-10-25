'use client';

import { useEffect, useState } from 'react';
import { getUsers } from '@/actions/users';

interface User {
  id: number;
  name: string | null;
  age: number | null;
}

export default function Home() {
  const [data, setData] = useState<User[]>([]);

  function get() {
    const fetch = async () => {
      const res = await getUsers();
      setData(res);
    };
    fetch();
  }

  useEffect(() => {
    get();
  }, []);

  return (
    <>
      <div>home</div>
      <div>
        {data.map((item) => (
          <div key={item.id}>
            <div className='flex gap-x-5'>
              <div>{item.name}</div>
              <div>{item.age}</div>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
