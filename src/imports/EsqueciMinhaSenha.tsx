import svgPaths from "./svg-v5qnukgh8n";
import imgImage2 from "figma:asset/bb52a50e47566e6ed60af9af071e633767caedde.png";
import imgImage1 from "figma:asset/bc2db48e27b2ec1a5b8fd1daec8e8167c74a0056.png";

function Frame() {
  return <div className="absolute left-[175px] size-[100px] top-[476px]" />;
}

function Frame1() {
  return <div className="absolute left-[80px] size-[100px] top-[639px]" />;
}

function Input() {
  return (
    <div className="bg-white min-w-[120px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[16px] py-[12px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-none not-italic opacity-49 relative shrink-0 text-[16px] text-black whitespace-nowrap">exemplo@gmail.com</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-[-0.5px] pointer-events-none rounded-[8.5px]" />
    </div>
  );
}

function Input1() {
  return (
    <div className="bg-white min-w-[120px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[16px] py-[12px] relative w-full">
          <p className="flex-[1_0_0] font-['Inter:Regular',sans-serif] font-normal leading-none min-h-px min-w-px not-italic opacity-49 relative text-[#1e1e1e] text-[16px]">insira sua senha</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-[-0.5px] pointer-events-none rounded-[8.5px]" />
    </div>
  );
}

function Input2() {
  return (
    <div className="bg-white min-w-[120px] relative rounded-[8px] shrink-0 w-full" data-name="Input">
      <div className="flex flex-row items-center min-w-[inherit] overflow-clip rounded-[inherit] size-full">
        <div className="content-stretch flex items-center min-w-[inherit] px-[16px] py-[12px] relative w-full">
          <p className="font-['Inter:Regular',sans-serif] font-normal leading-none not-italic opacity-49 relative shrink-0 text-[16px] text-black whitespace-nowrap">exemplo@gmail.com</p>
        </div>
      </div>
      <div aria-hidden="true" className="absolute border border-[#d9d9d9] border-solid inset-[-0.5px] pointer-events-none rounded-[8.5px]" />
    </div>
  );
}

export default function EsqueciMinhaSenha() {
  return (
    <div className="bg-[#2a2a2a] relative size-full" data-name="ESQUECI MINHA SENHA">
      <div className="absolute h-[946px] left-[-511px] top-[-11px] w-[1262px]" data-name="image 2">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage2} />
      </div>
      <Frame />
      <Frame1 />
      <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[39px] top-[352px] w-[333px]" data-name="Input Field">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[16px] text-white w-[min-content]">Nova Senha</p>
        <Input />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] h-[72px] items-start left-[39px] top-[430px] w-[333px]" data-name="Input Field">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[16px] text-white w-[min-content]">Confirmar Senha</p>
        <Input1 />
      </div>
      <div className="absolute bg-[#008993] content-stretch flex font-['SF_Pro:Regular',sans-serif] font-normal gap-[3px] h-[34px] items-center justify-center left-[119px] px-[10px] py-[4px] rounded-[1000px] text-[15px] text-white top-[722px] tracking-[-0.23px] w-[159px] whitespace-nowrap" data-name="Button - Content Area">
        <div className="flex flex-col justify-center leading-[0] relative shrink-0 text-center" style={{ fontVariationSettings: "'wdth' 100" }}>
          <p className="leading-[20px]">&nbsp;</p>
        </div>
        <p className="leading-[20px] relative shrink-0" style={{ fontVariationSettings: "'wdth' 100" }}>
          Alterar Senha
        </p>
      </div>
      <div className="absolute h-[254px] left-[17px] top-[13px] w-[364px]" data-name="image 1">
        <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={imgImage1} />
      </div>
      <div className="absolute content-stretch flex flex-col gap-[8px] items-start left-[39px] top-[282px] w-[333px]" data-name="Input Field">
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[16px] text-white w-[min-content]">EMAIL</p>
        <Input2 />
      </div>
      <div className="absolute left-[338px] overflow-clip size-[24px] top-[320px]" data-name="person">
        <div className="absolute inset-[16.67%]" data-name="icon">
          <svg className="absolute block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 16 16">
            <path d={svgPaths.p37375e00} fill="var(--fill-0, #1D1B20)" id="icon" />
          </svg>
        </div>
      </div>
      <div className="absolute h-[53px] left-[10px] overflow-clip top-[6px] w-[58px]" data-name="Arrow left">
        <div className="absolute inset-[20.83%]" data-name="Icon">
          <div className="absolute inset-[-3.23%_-2.96%]">
            <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 35.8333 32.9167">
              <path d={svgPaths.p1a5c9e40} id="Icon" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
}