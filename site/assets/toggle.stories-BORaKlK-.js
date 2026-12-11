import{j as e}from"./iframe-XsTk5F-n.js";import{a}from"./toggle-akvVDWGK.js";import{B as o}from"./bold-ImdoxrdX.js";import"./preload-helper-PPVm8Dsz.js";import"./Toggle-mzCOH5uj.js";import"./useControlled-ClImJ8rj.js";import"./useBaseUiId-SxLnJoyx.js";import"./reason-parts-B4Df-Ks3.js";import"./useIsoLayoutEffect-CirTU0n9.js";import"./useRenderElement-BGum_07c.js";import"./useButton-BcCgx7BY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-DqdC7_p-.js";import"./useCompositeItem-DMnEiVIV.js";import"./useCompositeListItem-CGGrqL6W.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-D1NMEdAH.js";const O={title:"Design System Package/Toggle",component:a,parameters:{controls:{include:["emphasis","size","disabled","defaultPressed"]}},args:{emphasis:"ghost",size:"regular",disabled:!1,defaultPressed:!1},argTypes:{emphasis:{control:"select",options:["ghost","tertiary"]},size:{control:"select",options:["small","regular","large"]},disabled:{control:"boolean"},defaultPressed:{control:"boolean"}},render:s=>e.jsx(a,{"aria-label":"Bold",...s,children:e.jsx(o,{})},String(s.defaultPressed))},l={},t={render:s=>e.jsx("div",{className:"pf-toggle-story-row",children:["ghost","tertiary"].map(r=>e.jsxs("span",{className:"pf-toggle-story-row",children:[e.jsx(a,{...s,emphasis:r,"aria-label":"Off",children:e.jsx(o,{})}),e.jsx(a,{...s,emphasis:r,"aria-label":"On",defaultPressed:!0,children:e.jsx(o,{})}),e.jsx(a,{...s,emphasis:r,"aria-label":"Disabled",disabled:!0,children:e.jsx(o,{})}),e.jsx(a,{...s,emphasis:r,"aria-label":"Disabled on",disabled:!0,defaultPressed:!0,children:e.jsx(o,{})})]},r))})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
