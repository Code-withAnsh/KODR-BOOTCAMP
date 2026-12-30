function Cards(props) {
  return (
    <article className="member-card h-full overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#1b2520]">
      <div className="relative h-72 overflow-hidden bg-[#304138]">
        <img
          className="portrait h-full w-full object-cover object-center"
          src={props.image}
          alt={`Portrait of ${props.user}`}
        />
        <span className="absolute left-4 top-4 rounded-full bg-[#c9ff8f] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#142019]">
          Team member
        </span>
      </div>
      <div className="p-5">
        <p className="mb-2 text-xs uppercase tracking-widest text-[#c9ff8f]">
          Dev collective
        </p>
        <h3 className="text-2xl font-semibold text-white">{props.user}</h3>
        <p className="mt-1 text-sm text-[#b5c2b8]">{props.userdesig}</p>
        <p className="mt-5 min-h-20 text-sm leading-6 text-[#a8b6ad]">
          {props.userbio}
        </p>
        <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4 text-xs text-[#b5c2b8]">
          <span>{props.userlocation}</span>
          <span className="shrink-0">{props.userExp}</span>
        </div>
      </div>
    </article>
  )
}

export default Cards
