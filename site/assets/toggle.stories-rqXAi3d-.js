import{j as e}from"./iframe-xI1j1b_o.js";import{T as r}from"./toggle-Bspu5e6t.js";import{B as o}from"./bold-CpYN2OFk.js";import"./preload-helper-PPVm8Dsz.js";import"./Toggle-DwLxfvBa.js";import"./useControlled-4Tn3WFic.js";import"./useBaseUiId-DNZWnl3d.js";import"./reason-parts-Bf5OmBST.js";import"./useIsoLayoutEffect--llidEPv.js";import"./useRenderElement-CGWbO3nQ.js";import"./useButton-BR1NpAqu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-X6FaXGsv.js";import"./useCompositeItem-RgFqWN9J.js";import"./useCompositeListItem-BUTpsDed.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-ChcMI6cU.js";const O={title:"Design System Package/Toggle",component:r,parameters:{controls:{include:["emphasis","size","disabled","defaultPressed"]}},args:{emphasis:"ghost",size:"regular",disabled:!1,defaultPressed:!1},argTypes:{emphasis:{control:"select",options:["ghost","tertiary"]},size:{control:"select",options:["small","regular","large"]},disabled:{control:"boolean"},defaultPressed:{control:"boolean"}},render:s=>e.jsx(r,{"aria-label":"Bold",...s,children:e.jsx(o,{})},String(s.defaultPressed))},l={},t={render:s=>e.jsx("div",{className:"pf-toggle-story-row",children:["ghost","tertiary"].map(a=>e.jsxs("span",{className:"pf-toggle-story-row",children:[e.jsx(r,{...s,emphasis:a,"aria-label":"Off",children:e.jsx(o,{})}),e.jsx(r,{...s,emphasis:a,"aria-label":"On",defaultPressed:!0,children:e.jsx(o,{})}),e.jsx(r,{...s,emphasis:a,"aria-label":"Disabled",disabled:!0,children:e.jsx(o,{})}),e.jsx(r,{...s,emphasis:a,"aria-label":"Disabled on",disabled:!0,defaultPressed:!0,children:e.jsx(o,{})})]},a))})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
