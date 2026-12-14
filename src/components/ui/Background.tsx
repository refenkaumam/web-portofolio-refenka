export default function Background() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="grid-overlay absolute inset-0" />
      <div className="mist mist-drift left-1/2 top-[-18rem] ml-[-22rem] h-[44rem] w-[44rem]" />
      <div className="mist mist-drift -right-40 bottom-[-14rem] h-[34rem] w-[34rem] opacity-60 [animation-delay:-12s]" />
      <div className="grain absolute inset-0" />
    </div>
  )
}
