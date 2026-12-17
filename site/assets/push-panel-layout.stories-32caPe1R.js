import{j as r}from"./iframe-jv1RVk8K.js";import{P as s}from"./push-panel-layout-DCV5Br_f.js";import{T as i}from"./text-Cm8KC0fe.js";import{B as p}from"./button-YGXBOtpO.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-5U1JUXwA.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-BhbiXCNk.js";import"./ReactStore-ByQkorxl.js";import"./index-DG1BBOdK.js";import"./index-Cnpv8x0v.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-gfPtZQHB.js";import"./useIsoLayoutEffect-Cazu_NCG.js";import"./useRenderElement-DVMNZezY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-KgqoZp0S.js";import"./with-selector-C76Ia1_3.js";import"./FloatingRootStore-C5CzSI4B.js";import"./useOpenChangeComplete-CFXWJB2c.js";import"./useAnimationFrame-B5nNrgfE.js";import"./useOnMount-DjQ6ytR7.js";import"./useTimeout-Bymt7yvz.js";import"./useTransitionStatus-D1cWgm0N.js";import"./store-BLT_I0fS.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-CviKAiOV.js";import"./useBaseUiId-CqqwLf6j.js";import"./safePolygon-DJ2vt9Sh.js";import"./useFocus-xMVWv-4d.js";import"./usePopupHandleStore-lVGm9yZ5.js";import"./FloatingPortalLite-BZ_Go5Fm.js";import"./usePositioner-CeAlwALz.js";import"./DirectionContext-CJ8f5_-p.js";import"./useRender-C0cG7R_9.js";import"./indicator-D7khsgRy.js";import"./Button-DsHkbG0m.js";import"./useButton-BTNRpA-9.js";import"./loader-circle-TNogmc9r.js";import"./createLucideIcon-SHkVSDFP.js";const te={title:"Design System Package/Push Panel Layout",component:s,parameters:{layout:"padded",controls:{include:["placement","narrowLayout","unstyled"]}},args:{placement:"start",narrowLayout:"stack",unstyled:!1,defaultOpen:!1,toolbar:({open:e,toggle:n})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:n,children:"Filters"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Filters",hidden:!e,className:"pf-push-panel-layout-story-panel",children:r.jsx(i,{children:"Panel content"})}),children:r.jsx(i,{children:"Results stay in view next to the panel."})},argTypes:{placement:{control:"inline-radio",options:["start","end"]},narrowLayout:{control:"inline-radio",options:["stack","preserve"]},unstyled:{control:"boolean"}}},t={},o={args:{defaultOpen:!0}},a={args:{placement:"end",defaultOpen:!0,toolbar:({open:e,toggle:n})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:n,children:"Preview"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Preview",hidden:!e,children:"The selected document appears here."}),children:r.jsx(i,{children:"Continue browsing documents with the preview open."})}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    defaultOpen: true
  }
}`,...o.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
}`,...a.parameters?.docs?.source}}};const oe=["Playground","OpenByDefault","Preview"];export{o as OpenByDefault,t as Playground,a as Preview,oe as __namedExportsOrder,te as default};
