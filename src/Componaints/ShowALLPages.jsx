import { useContext } from 'react';
import { NavLink } from 'react-router';
import { SetColor } from '../Context/DataContext';

const links  = [
  { to: '/all', label: 'All', key: 'all' },
  { to: '/pending', label: 'Pending', key: 'pending' },
  { to: '/complate', label: 'Completed', key: 'complate' },
];

export default function ShowALLPages() {
  const { setColorChange } = useContext(SetColor);

  return (
    <nav aria-label="Task filters" className="mt-5 flex w-full items-center justify-center gap-2 rounded-2xl   p-2 sm:gap-3">
      {links.map(({ to, label, key }) => (
        <NavLink
          key={key}
          to={to}
          onClick={() => setColorChange(key)}
          className={({ isActive }) => ` bg-[#171B24] border  border-[#273244] min-w-0 flex-1 rounded-xl px-2 py-2.5 text-center text-sm font-semibold transition sm:flex-none sm:px-8 ${isActive ? 'bg-purple-700 text-white' : 'text-[#AAB4C5] hover:bg-[#252B38] hover:text-white'}`}
        >
          {label}
        </NavLink>
      ))}
    </nav>
  );
}
