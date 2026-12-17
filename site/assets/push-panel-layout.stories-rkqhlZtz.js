import{j as r}from"./iframe-ItAp_0GE.js";import{P as m}from"./push-panel-layout-uEM1z8sO.js";import{T as s}from"./text-Clm5_Wjj.js";import{B as p}from"./button-Pa8AaS7I.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-D8dq__a2.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-CqPb6atu.js";import"./ReactStore-CbHnW586.js";import"./index-DwHkVX_z.js";import"./index-a1qAhn8z.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B4kE8WSv.js";import"./useIsoLayoutEffect-DDWw1Ynz.js";import"./useRenderElement-Bn2aFjBJ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-C1vYdHk2.js";import"./with-selector-esk-vWVb.js";import"./FloatingRootStore-Do060W3j.js";import"./useOpenChangeComplete-BtmmzuBr.js";import"./useAnimationFrame-UoUDdjKj.js";import"./useOnMount-CSTIfzBV.js";import"./useTimeout-HbMWBegj.js";import"./useTransitionStatus-BRMdSh9N.js";import"./store-DfUcIsNa.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-etF0Ctre.js";import"./useBaseUiId-DJH3ehLG.js";import"./safePolygon-DH__y3s7.js";import"./useFocus-BDSWA8Ze.js";import"./usePopupHandleStore-BiblOH6t.js";import"./FloatingPortalLite-oUjcyF5U.js";import"./usePositioner-CulWJLAt.js";import"./DirectionContext-HX-vnGY-.js";import"./useRender-DLr0Rr56.js";import"./indicator-Bh9VvOmo.js";import"./Button-89YgHdB5.js";import"./useButton-D2c_jmQQ.js";import"./loader-circle-WWUE8N_X.js";import"./createLucideIcon-DPHEKMmy.js";const te={title:"Design System Package/Push Panel Layout",component:m,parameters:{layout:"padded",controls:{include:["placement","narrowLayout","unstyled"]}},args:{placement:"start",narrowLayout:"stack",unstyled:!1,defaultOpen:!1,toolbar:({open:e,toggle:i})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Filters"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Filters",hidden:!e,className:"pf-push-panel-layout-story-panel",children:r.jsx(s,{children:"Panel content"})}),children:r.jsx(s,{children:"Results stay in view next to the panel."})},argTypes:{placement:{control:"inline-radio",options:["start","end"]},narrowLayout:{control:"inline-radio",options:["stack","preserve"]},unstyled:{control:"boolean"}}},o={},t={args:{defaultOpen:!0}},a={args:{placement:"end",defaultOpen:!0,toolbar:({open:e,toggle:i})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Preview"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Preview",hidden:!e,children:"The selected document appears here."}),children:r.jsx(s,{children:"Continue browsing documents with the preview open."})}},n={args:{toolbarGap:"comfortable"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...t.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    placement: "end",
    defaultOpen: true,
    toolbar: ({
      open,
      toggle
    }) => <Button emphasis="secondary" aria-expanded={open} onClick={toggle}>
        Preview
      </Button>,
    panel: ({
      open
    }) => <aside aria-label="Preview" hidden={!open}>
        The selected document appears here.
      </aside>,
    children: <Text>Continue browsing documents with the preview open.</Text>
  }
}`,...a.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  args: {
    toolbarGap: "comfortable"
  }
}`,...n.parameters?.docs?.source}}};const ae=["Playground","OpenByDefault","Preview","CollectionInset"];export{n as CollectionInset,t as OpenByDefault,o as Playground,a as Preview,ae as __namedExportsOrder,te as default};
