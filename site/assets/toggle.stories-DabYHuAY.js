import{j as e}from"./iframe-C0bvcu5-.js";import{T as a}from"./toggle-3y36dqE5.js";import{B as o}from"./bold-AfWZu1c4.js";import"./preload-helper-PPVm8Dsz.js";import"./Toggle-Da9DqJ3y.js";import"./useControlled-H2B-rUBO.js";import"./useBaseUiId-CMEm2ptJ.js";import"./reason-parts-CrEA8qA-.js";import"./useIsoLayoutEffect-BVewgFmZ.js";import"./useRenderElement-C2gk2x9g.js";import"./useButton-DLSAiVHl.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-_5GWa-mO.js";import"./useCompositeItem-BmimBd9y.js";import"./useCompositeListItem-6eQDQR8h.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-DMzETc0P.js";const D={title:"Design System Package/Toggle",component:a,parameters:{controls:{include:["emphasis","size","shape","iconOnly","disabled","defaultPressed"]}},args:{emphasis:"ghost",size:"regular",shape:"rounded",iconOnly:!1,disabled:!1,defaultPressed:!1},argTypes:{emphasis:{control:"select",options:["ghost","tertiary"]},size:{control:"select",options:["compact","small","regular","large"]},shape:{control:"inline-radio",options:["rounded","pill"]},iconOnly:{control:"boolean"},disabled:{control:"boolean"},defaultPressed:{control:"boolean"}},render:s=>e.jsxs(a,{"aria-label":"Bold",...s,children:[e.jsx(o,{}),!s.iconOnly&&"Bold"]},String(s.defaultPressed))},l={},t={render:s=>e.jsx("div",{className:"pf-toggle-story-row",children:["ghost","tertiary"].map(r=>e.jsxs("span",{className:"pf-toggle-story-row",children:[e.jsx(a,{...s,emphasis:r,"aria-label":"Off",children:e.jsx(o,{})}),e.jsx(a,{...s,emphasis:r,"aria-label":"On",defaultPressed:!0,children:e.jsx(o,{})}),e.jsx(a,{...s,emphasis:r,"aria-label":"Disabled",disabled:!0,children:e.jsx(o,{})}),e.jsx(a,{...s,emphasis:r,"aria-label":"Disabled on",disabled:!0,defaultPressed:!0,children:e.jsx(o,{})})]},r))})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
