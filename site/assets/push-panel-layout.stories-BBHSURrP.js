import{j as r}from"./iframe-CiOPTJ9N.js";import{P as m}from"./push-panel-layout-CE4k8LBB.js";import{T as s}from"./text-B6DkVU2S.js";import{B as p}from"./button-Bx0-l0vO.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-Bwx9LwhM.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-5efiVTpq.js";import"./ReactStore-OqrsHnO9.js";import"./index-B6PlyuTu.js";import"./index-C_lpPNCz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-OgvL0qy-.js";import"./useIsoLayoutEffect-CI2ppurR.js";import"./useRenderElement-4ppdMBZS.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-QmTP_9Kj.js";import"./with-selector-Byv5YUP5.js";import"./FloatingRootStore-YRIqWl-c.js";import"./useOpenChangeComplete-m3Xc4xOa.js";import"./useAnimationFrame-D7SiRsDd.js";import"./useOnMount-Bb0TY2a1.js";import"./useTimeout-mjuLVLGk.js";import"./useTransitionStatus-i8vROly5.js";import"./store-BjRqyxrY.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BALTNBwG.js";import"./useBaseUiId-DdAjsaWa.js";import"./safePolygon-5cTcYmxi.js";import"./useFocus-kzquajmM.js";import"./usePopupHandleStore-DDA5toM2.js";import"./FloatingPortalLite-Dr3VmTUE.js";import"./usePositioner-DpMNeaQg.js";import"./DirectionContext-36r8GnfH.js";import"./useRender-Dakidp3i.js";import"./indicator-Cm3OrXSF.js";import"./Button-BAESSxxJ.js";import"./useButton-xb0H-oM_.js";import"./loader-circle-CrL7M-s4.js";import"./createLucideIcon-ojCb-Uvu.js";const te={title:"Design System Package/Push Panel Layout",component:m,parameters:{layout:"padded",controls:{include:["placement","narrowLayout","unstyled"]}},args:{placement:"start",narrowLayout:"stack",unstyled:!1,defaultOpen:!1,toolbar:({open:e,toggle:i})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Filters"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Filters",hidden:!e,className:"pf-push-panel-layout-story-panel",children:r.jsx(s,{children:"Panel content"})}),children:r.jsx(s,{children:"Results stay in view next to the panel."})},argTypes:{placement:{control:"inline-radio",options:["start","end"]},narrowLayout:{control:"inline-radio",options:["stack","preserve"]},unstyled:{control:"boolean"}}},o={},t={args:{defaultOpen:!0}},a={args:{placement:"end",defaultOpen:!0,toolbar:({open:e,toggle:i})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Preview"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Preview",hidden:!e,children:"The selected document appears here."}),children:r.jsx(s,{children:"Continue browsing documents with the preview open."})}},n={args:{toolbarGap:"comfortable"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
