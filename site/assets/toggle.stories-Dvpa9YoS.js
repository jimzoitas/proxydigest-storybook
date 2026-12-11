import{j as e}from"./iframe-zfeMCeQO.js";import{a}from"./toggle-D5wnSNXe.js";import{B as o}from"./bold-Ba99Y2gh.js";import"./preload-helper-PPVm8Dsz.js";import"./Toggle-GMIHz_Cl.js";import"./useControlled-DZUA5LKl.js";import"./useBaseUiId-0ZuXUbBo.js";import"./reason-parts-B5PhrFQh.js";import"./useIsoLayoutEffect-lsIT1VoJ.js";import"./useRenderElement-B6WIWWUA.js";import"./useButton-CaWK90hu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-CAIxhZnq.js";import"./useCompositeItem-4e9KUSKZ.js";import"./useCompositeListItem-CXrT60E3.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-LTe-CWuo.js";const O={title:"Design System Package/Toggle",component:a,parameters:{controls:{include:["emphasis","size","disabled","defaultPressed"]}},args:{emphasis:"ghost",size:"regular",disabled:!1,defaultPressed:!1},argTypes:{emphasis:{control:"select",options:["ghost","tertiary"]},size:{control:"select",options:["small","regular","large"]},disabled:{control:"boolean"},defaultPressed:{control:"boolean"}},render:s=>e.jsx(a,{"aria-label":"Bold",...s,children:e.jsx(o,{})},String(s.defaultPressed))},l={},t={render:s=>e.jsx("div",{className:"pf-toggle-story-row",children:["ghost","tertiary"].map(r=>e.jsxs("span",{className:"pf-toggle-story-row",children:[e.jsx(a,{...s,emphasis:r,"aria-label":"Off",children:e.jsx(o,{})}),e.jsx(a,{...s,emphasis:r,"aria-label":"On",defaultPressed:!0,children:e.jsx(o,{})}),e.jsx(a,{...s,emphasis:r,"aria-label":"Disabled",disabled:!0,children:e.jsx(o,{})}),e.jsx(a,{...s,emphasis:r,"aria-label":"Disabled on",disabled:!0,defaultPressed:!0,children:e.jsx(o,{})})]},r))})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
