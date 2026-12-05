import{j as e}from"./iframe-CzpW173f.js";import{T as r}from"./toggle-CmohGqgN.js";import{B as o}from"./bold-CGdPFYCM.js";import"./preload-helper-PPVm8Dsz.js";import"./Toggle-Ceq241oZ.js";import"./useControlled-BU1Aw197.js";import"./useBaseUiId-CEDkNPsR.js";import"./reason-parts-Dx51_rqx.js";import"./useIsoLayoutEffect-DINw2wbv.js";import"./useRenderElement-CDFnWESz.js";import"./useButton-C0VOfb7x.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-F0PhFI1E.js";import"./useCompositeItem-CIYuKtPC.js";import"./useCompositeListItem-Cxh36yN1.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-Dkh4xIlP.js";const O={title:"Design System Package/Toggle",component:r,parameters:{controls:{include:["emphasis","size","disabled","defaultPressed"]}},args:{emphasis:"ghost",size:"regular",disabled:!1,defaultPressed:!1},argTypes:{emphasis:{control:"select",options:["ghost","tertiary"]},size:{control:"select",options:["small","regular","large"]},disabled:{control:"boolean"},defaultPressed:{control:"boolean"}},render:s=>e.jsx(r,{"aria-label":"Bold",...s,children:e.jsx(o,{})},String(s.defaultPressed))},l={},t={render:s=>e.jsx("div",{className:"pf-toggle-story-row",children:["ghost","tertiary"].map(a=>e.jsxs("span",{className:"pf-toggle-story-row",children:[e.jsx(r,{...s,emphasis:a,"aria-label":"Off",children:e.jsx(o,{})}),e.jsx(r,{...s,emphasis:a,"aria-label":"On",defaultPressed:!0,children:e.jsx(o,{})}),e.jsx(r,{...s,emphasis:a,"aria-label":"Disabled",disabled:!0,children:e.jsx(o,{})}),e.jsx(r,{...s,emphasis:a,"aria-label":"Disabled on",disabled:!0,defaultPressed:!0,children:e.jsx(o,{})})]},a))})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  render: args => <div className="pf-toggle-story-row">
      {(["ghost", "tertiary"] as const).map(emphasis => <span className="pf-toggle-story-row" key={emphasis}>
          <Toggle {...args} emphasis={emphasis} aria-label="Off">
            <Bold />
          </Toggle>
          <Toggle {...args} emphasis={emphasis} aria-label="On" defaultPressed>
            <Bold />
          </Toggle>
          <Toggle {...args} emphasis={emphasis} aria-label="Disabled" disabled>
            <Bold />
          </Toggle>
          <Toggle {...args} emphasis={emphasis} aria-label="Disabled on" disabled defaultPressed>
            <Bold />
          </Toggle>
        </span>)}
    </div>
}`,...t.parameters?.docs?.source}}};const w=["Playground","States"];export{l as Playground,t as States,w as __namedExportsOrder,O as default};
