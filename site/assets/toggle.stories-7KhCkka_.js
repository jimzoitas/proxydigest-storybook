import{j as e}from"./iframe-Cq0FzqGP.js";import{T as a}from"./toggle-CnnCwWoa.js";import{B as o}from"./bold-DOzduJCV.js";import"./preload-helper-PPVm8Dsz.js";import"./Toggle-B3nLeTkn.js";import"./useControlled-C6cIpFJY.js";import"./useBaseUiId-PS4GeQJ1.js";import"./reason-parts--n9IShq8.js";import"./useIsoLayoutEffect-BzpyiqH4.js";import"./useRenderElement-CPc6_VJv.js";import"./useButton-BRGtowih.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-BLQ88fSO.js";import"./useCompositeItem-v3wmHjfv.js";import"./useCompositeListItem-LOf3FlHC.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-CPHZC6SH.js";const D={title:"Design System Package/Toggle",component:a,parameters:{controls:{include:["emphasis","size","shape","iconOnly","disabled","defaultPressed"]}},args:{emphasis:"ghost",size:"regular",shape:"rounded",iconOnly:!1,disabled:!1,defaultPressed:!1},argTypes:{emphasis:{control:"select",options:["ghost","tertiary"]},size:{control:"select",options:["compact","small","regular","large"]},shape:{control:"inline-radio",options:["rounded","pill"]},iconOnly:{control:"boolean"},disabled:{control:"boolean"},defaultPressed:{control:"boolean"}},render:s=>e.jsxs(a,{"aria-label":"Bold",...s,children:[e.jsx(o,{}),!s.iconOnly&&"Bold"]},String(s.defaultPressed))},l={},t={render:s=>e.jsx("div",{className:"pf-toggle-story-row",children:["ghost","tertiary"].map(r=>e.jsxs("span",{className:"pf-toggle-story-row",children:[e.jsx(a,{...s,emphasis:r,"aria-label":"Off",children:e.jsx(o,{})}),e.jsx(a,{...s,emphasis:r,"aria-label":"On",defaultPressed:!0,children:e.jsx(o,{})}),e.jsx(a,{...s,emphasis:r,"aria-label":"Disabled",disabled:!0,children:e.jsx(o,{})}),e.jsx(a,{...s,emphasis:r,"aria-label":"Disabled on",disabled:!0,defaultPressed:!0,children:e.jsx(o,{})})]},r))})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source}}};const w=["Playground","States"];export{l as Playground,t as States,w as __namedExportsOrder,D as default};
