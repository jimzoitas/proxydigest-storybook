import{j as r}from"./iframe-CXnYhzz-.js";import{P as m}from"./push-panel-layout-BYswhkNT.js";import{T as s}from"./text-BcVmTsjg.js";import{B as p}from"./button-DIU3OgRF.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-BGb-J5E5.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DfCIxUwc.js";import"./ReactStore-Lb_2LgTF.js";import"./index-CucM2qYI.js";import"./index-YuZ1QWHi.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DeAuPcXp.js";import"./useIsoLayoutEffect-C2zTAI1Z.js";import"./useRenderElement-Dr5eVdm1.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BZQocEW7.js";import"./with-selector-DND4qNyM.js";import"./FloatingRootStore-DIRl0Hfn.js";import"./useOpenChangeComplete-S_M_kr6C.js";import"./useAnimationFrame-C65UwOjl.js";import"./useOnMount-ChrU6pbd.js";import"./useTimeout-Cm_JTzde.js";import"./useTransitionStatus-DCO4wjXq.js";import"./store-Di4aUFHs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CTPp68Ji.js";import"./useBaseUiId-CwdNTltm.js";import"./safePolygon-D4xhceQI.js";import"./useFocus-C8WyOw4Q.js";import"./usePopupHandleStore-gpmOtGW4.js";import"./FloatingPortalLite-DJDfzpSJ.js";import"./usePositioner-CiZw8Cca.js";import"./DirectionContext-BmDSbdTo.js";import"./useRender-C2galfSA.js";import"./indicator-D01s3pMr.js";import"./Button-BPKTD9U8.js";import"./useButton-BkTd7prG.js";import"./loader-circle-CszkR77U.js";import"./createLucideIcon-DlduBTWi.js";const te={title:"Design System Package/Push Panel Layout",component:m,parameters:{layout:"padded",controls:{include:["placement","narrowLayout","unstyled"]}},args:{placement:"start",narrowLayout:"stack",unstyled:!1,defaultOpen:!1,toolbar:({open:e,toggle:i})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Filters"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Filters",hidden:!e,className:"pf-push-panel-layout-story-panel",children:r.jsx(s,{children:"Panel content"})}),children:r.jsx(s,{children:"Results stay in view next to the panel."})},argTypes:{placement:{control:"inline-radio",options:["start","end"]},narrowLayout:{control:"inline-radio",options:["stack","preserve"]},unstyled:{control:"boolean"}}},o={},t={args:{defaultOpen:!0}},a={args:{placement:"end",defaultOpen:!0,toolbar:({open:e,toggle:i})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Preview"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Preview",hidden:!e,children:"The selected document appears here."}),children:r.jsx(s,{children:"Continue browsing documents with the preview open."})}},n={args:{toolbarGap:"comfortable"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
