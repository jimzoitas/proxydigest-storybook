import{j as e}from"./iframe-C1Uw95A1.js";import{T as r}from"./toggle-B5r3Hr-a.js";import{B as o}from"./bold-BR-zhlOK.js";import"./preload-helper-PPVm8Dsz.js";import"./Toggle-C9oNyS8y.js";import"./useControlled-B3qBPoFO.js";import"./useBaseUiId-BuWQ5Vuy.js";import"./reason-parts-Da4ugyFp.js";import"./useIsoLayoutEffect-DrDra11v.js";import"./useRenderElement-BOUFbijY.js";import"./useButton-BXGsF3da.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-Cng758m0.js";import"./useCompositeItem-CPc3O8hi.js";import"./useCompositeListItem-CywxFNcW.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./createLucideIcon-Behdp28i.js";const O={title:"Design System Package/Toggle",component:r,parameters:{controls:{include:["emphasis","size","disabled","defaultPressed"]}},args:{emphasis:"ghost",size:"regular",disabled:!1,defaultPressed:!1},argTypes:{emphasis:{control:"select",options:["ghost","tertiary"]},size:{control:"select",options:["small","regular","large"]},disabled:{control:"boolean"},defaultPressed:{control:"boolean"}},render:s=>e.jsx(r,{"aria-label":"Bold",...s,children:e.jsx(o,{})},String(s.defaultPressed))},l={},t={render:s=>e.jsx("div",{className:"pf-toggle-story-row",children:["ghost","tertiary"].map(a=>e.jsxs("span",{className:"pf-toggle-story-row",children:[e.jsx(r,{...s,emphasis:a,"aria-label":"Off",children:e.jsx(o,{})}),e.jsx(r,{...s,emphasis:a,"aria-label":"On",defaultPressed:!0,children:e.jsx(o,{})}),e.jsx(r,{...s,emphasis:a,"aria-label":"Disabled",disabled:!0,children:e.jsx(o,{})}),e.jsx(r,{...s,emphasis:a,"aria-label":"Disabled on",disabled:!0,defaultPressed:!0,children:e.jsx(o,{})})]},a))})};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:"{}",...l.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
