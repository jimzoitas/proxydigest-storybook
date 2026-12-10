import{j as e}from"./iframe-D3pIidsu.js";import{a as d,T as l}from"./toggle-B3A3haM3.js";/* empty css                     */import{T as m}from"./ToggleGroup-D38LGIWQ.js";import{c as h}from"./cn-M6QGW1UD.js";import{c as s}from"./createLucideIcon-I5Bt1XBP.js";import"./preload-helper-PPVm8Dsz.js";import"./Toggle-BnHHP3NO.js";import"./useControlled-b7R0k2is.js";import"./useBaseUiId-DJFmhM5g.js";import"./reason-parts-ChcS7rda.js";import"./useIsoLayoutEffect-Df5ZU16Z.js";import"./useRenderElement-BvM6FtnP.js";import"./useButton-C5blknwS.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./formatErrorMessage-ChoxhDD1.js";import"./CompositeItem-4XIdPNvQ.js";import"./useCompositeItem-sLD0Sts_.js";import"./useCompositeListItem-DEC_uWyG.js";import"./CompositeRoot-CatK-Qid.js";import"./CompositeList-Cs43YqIk.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-DrRmP47D.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./DirectionContext-CK7Y1UEa.js";import"./ToolbarRootContext-Dr3hjLiJ.js";import"./clsx-B-dksMZM.js";const x=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M17 12H7",key:"16if0g"}],["path",{d:"M19 19H5",key:"vjpgq2"}]],n=s("text-align-center",x);const f=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M21 12H9",key:"dn1m92"}],["path",{d:"M21 19H7",key:"4cu937"}]],o=s("text-align-end",f);const T=[["path",{d:"M21 5H3",key:"1fi0y6"}],["path",{d:"M15 12H3",key:"6jk70r"}],["path",{d:"M17 19H3",key:"z6ezky"}]],g=s("text-align-start",T);function r({className:a,emphasis:c,size:p,...u}){return e.jsx(d,{value:{emphasis:c,size:p},children:e.jsx(m,{className:h("pf-toggle-group",a),...u})})}r.__docgenInfo={description:'A row of related toggles. Put `<Toggle value="…">` children inside; the group sets their `emphasis` and `size`.',methods:[],displayName:"ToggleGroup",props:{className:{required:!1,tsType:{name:"string"},description:""},emphasis:{required:!1,tsType:{name:"union",raw:'"ghost" | "tertiary"',elements:[{name:"literal",value:'"ghost"'},{name:"literal",value:'"tertiary"'}]},description:""},size:{required:!1,tsType:{name:"union",raw:'"compact" | "small" | "regular" | "large"',elements:[{name:"literal",value:'"compact"'},{name:"literal",value:'"small"'},{name:"literal",value:'"regular"'},{name:"literal",value:'"large"'}]},description:""}}};const K={title:"Design System Package/ToggleGroup",component:r,parameters:{controls:{include:["emphasis","size","multiple","disabled","orientation"]}},args:{emphasis:"ghost",size:"regular",multiple:!1,disabled:!1,orientation:"horizontal"},argTypes:{emphasis:{control:"select",options:["ghost","tertiary"]},size:{control:"select",options:["small","regular","large"]},multiple:{control:"boolean"},disabled:{control:"boolean"},orientation:{control:"select",options:["horizontal","vertical"]}},render:a=>e.jsxs(r,{"aria-label":"Text alignment",...a,children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(g,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(n,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(o,{})})]})},t={},i={render:a=>e.jsxs("div",{children:[e.jsxs(r,{...a,"aria-label":"Single",defaultValue:["center"],children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(g,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(n,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(o,{})})]}),e.jsxs(r,{...a,"aria-label":"Multiple",multiple:!0,defaultValue:["left","right"],children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(g,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(n,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(o,{})})]}),e.jsxs(r,{...a,"aria-label":"Disabled",disabled:!0,children:[e.jsx(l,{value:"left","aria-label":"Align left",children:e.jsx(g,{})}),e.jsx(l,{value:"center","aria-label":"Align center",children:e.jsx(n,{})}),e.jsx(l,{value:"right","aria-label":"Align right",children:e.jsx(o,{})})]})]})};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  render: args => <div>
      <ToggleGroup {...args} aria-label="Single" defaultValue={["center"]}>
        <Toggle value="left" aria-label="Align left">
          <AlignLeft />
        </Toggle>
        <Toggle value="center" aria-label="Align center">
          <AlignCenter />
        </Toggle>
        <Toggle value="right" aria-label="Align right">
          <AlignRight />
        </Toggle>
      </ToggleGroup>
      <ToggleGroup {...args} aria-label="Multiple" multiple defaultValue={["left", "right"]}>
        <Toggle value="left" aria-label="Align left">
          <AlignLeft />
        </Toggle>
        <Toggle value="center" aria-label="Align center">
          <AlignCenter />
        </Toggle>
        <Toggle value="right" aria-label="Align right">
          <AlignRight />
        </Toggle>
      </ToggleGroup>
      <ToggleGroup {...args} aria-label="Disabled" disabled>
        <Toggle value="left" aria-label="Align left">
          <AlignLeft />
        </Toggle>
        <Toggle value="center" aria-label="Align center">
          <AlignCenter />
        </Toggle>
        <Toggle value="right" aria-label="Align right">
          <AlignRight />
        </Toggle>
      </ToggleGroup>
    </div>
}`,...i.parameters?.docs?.source}}};const Q=["Playground","States"];export{t as Playground,i as States,Q as __namedExportsOrder,K as default};
