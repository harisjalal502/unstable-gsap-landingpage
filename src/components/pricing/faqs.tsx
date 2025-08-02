export default function FaqsModule({ data }: { data: Array<any> }) {
  return (
    <div className="mx-auto mt-120 flex w-[90%] flex-col max-md:mt-80 max-md:w-full">
      <h2 className="text-display border-b border-[#2B2B2B] pb-24 font-semibold text-balance max-md:text-[2.5rem]">
        Frequently Asked Questions
      </h2>
      <ul className="mt-32 flex flex-col gap-32">
        {data.map(({ question, answer }, index) => (
          <li
            key={`faq-${index + 1}`}
            className="flex flex-col border-b border-[#2B2B2B] pb-28"
          >
            <h3 className="text-body-l font-medium text-balance">{question}</h3>
            <p className="text-body-m mt-16 leading-[1.5em] text-[#ACACAC]">
              {answer}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
