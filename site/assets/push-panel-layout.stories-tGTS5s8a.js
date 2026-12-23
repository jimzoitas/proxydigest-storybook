import{j as r}from"./iframe-CI-6tmy7.js";import{P as m}from"./push-panel-layout-BQmVa8ZP.js";import{T as p}from"./text-kSH68pQr.js";import{B as s}from"./button-CMatl48S.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-CIxrSgxm.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-DHdgLXGa.js";import"./ReactStore-DDVyN-JX.js";import"./index-7tBPZH1H.js";import"./index-B4vMJvND.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-P3LH08wZ.js";import"./useIsoLayoutEffect-BTtlGmcF.js";import"./useRenderElement-D4bmD4Hq.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DAcWubJc.js";import"./with-selector-CH0h2pxX.js";import"./FloatingRootStore-mCdpocp5.js";import"./useOpenChangeComplete--1Kg_pCc.js";import"./useAnimationFrame-Dkh5Ktl4.js";import"./useOnMount-8F79bJUE.js";import"./useTimeout-BOmxoF2O.js";import"./useTransitionStatus-Dy8URyuQ.js";import"./store-CcNt2RWb.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DEe__0RY.js";import"./useBaseUiId-JGpKzFHW.js";import"./safePolygon-CcZxyb1J.js";import"./useFocus-B65kpVap.js";import"./usePopupHandleStore-BZ-UbESq.js";import"./FloatingPortalLite-C7F7w10G.js";import"./usePositioner-DgWxjseL.js";import"./DirectionContext-B1Q7bkIg.js";import"./useRender-DmLkHsaM.js";import"./loader-circle-BTNoHK_Z.js";import"./createLucideIcon-BfWibGJW.js";import"./sparkle-DUaITVhZ.js";import"./plus-BDBtHtgP.js";import"./sparkles-BrEJZtnU.js";import"./indicator-DJUJmpVk.js";import"./Button-CnYsQWay.js";import"./useButton-Ryu_4Gie.js";const ie={title:"Design System Package/Push Panel Layout",component:m,parameters:{layout:"padded",controls:{include:["placement","narrowLayout","unstyled"]}},args:{placement:"start",narrowLayout:"stack",unstyled:!1,defaultOpen:!1,toolbar:({open:e,toggle:i})=>r.jsx(s,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Filters"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Filters",hidden:!e,className:"pf-push-panel-layout-story-panel",children:r.jsx(p,{children:"Panel content"})}),children:r.jsx(p,{children:"Results stay in view next to the panel."})},argTypes:{placement:{control:"inline-radio",options:["start","end"]},narrowLayout:{control:"inline-radio",options:["stack","preserve"]},unstyled:{control:"boolean"}}},o={},t={args:{defaultOpen:!0}},a={args:{placement:"end",defaultOpen:!0,toolbar:({open:e,toggle:i})=>r.jsx(s,{emphasis:"secondary","aria-expanded":e,onClick:i,children:"Preview"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Preview",hidden:!e,children:"The selected document appears here."}),children:r.jsx(p,{children:"Continue browsing documents with the preview open."})}},n={args:{toolbarGap:"comfortable"}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:"{}",...o.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source}}};const pe=["Playground","OpenByDefault","Preview","CollectionInset"];export{n as CollectionInset,t as OpenByDefault,o as Playground,a as Preview,pe as __namedExportsOrder,ie as default};
