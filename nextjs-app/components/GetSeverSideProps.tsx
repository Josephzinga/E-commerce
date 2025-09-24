export const getSeverSideProps = async ({ id }: { id: number }) => {
  const res = await fetch(`http://localhost:8000/api/users/${id}`);
  const data = await res.json();
  console.log(data);
};

export default getSeverSideProps;
