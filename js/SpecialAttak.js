export default function extractSpecialAttacks({ special }) {
  if (!special || !Array.isArray(special)) {
    return [];
  }

  return special.map((attack) => {
    const { id, name, icon, description = 'Описание недоступно' } = attack;
    return { id, name, icon, description };
  });
}