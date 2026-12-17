import{j as r}from"./iframe-Blf-cEp-.js";import{P as s}from"./push-panel-layout-CFx_UYPd.js";import{T as i}from"./text-BNaRaOoz.js";import{B as p}from"./button-B_iYCy2Y.js";import"./preload-helper-PPVm8Dsz.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./tooltip-CaLUEuA3.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./TooltipProvider-Cw0V9ocF.js";import"./ReactStore-XSHAMq9d.js";import"./index-JBymQhh4.js";import"./index-DqamgHyc.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CR61N-gO.js";import"./useIsoLayoutEffect-CwJrE09h.js";import"./useRenderElement-CQd3PZbv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BOHIkS-p.js";import"./with-selector-bf6RWJFN.js";import"./FloatingRootStore-DRphEEWf.js";import"./useOpenChangeComplete-BGYdVCkW.js";import"./useAnimationFrame-q9AP3YRu.js";import"./useOnMount-C5xyuiY5.js";import"./useTimeout-Cwm6XW9G.js";import"./useTransitionStatus-AkBvtA2m.js";import"./store-ugduJlKs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-DJk93XNf.js";import"./useBaseUiId-BaWnTrzW.js";import"./safePolygon-3YVxjLYD.js";import"./useFocus-BcXkcGc8.js";import"./usePopupHandleStore-yJLk-NZ7.js";import"./FloatingPortalLite-CxqWKoHH.js";import"./usePositioner-Bqo68RpP.js";import"./DirectionContext-Cncw-KbL.js";import"./useRender-CE8ZORXh.js";import"./indicator-CchtkN1i.js";import"./Button-DXZzjlQI.js";import"./useButton-CCJSIU5B.js";import"./loader-circle-Ci7V4FIY.js";import"./createLucideIcon-5dgP6OuR.js";const te={title:"Design System Package/Push Panel Layout",component:s,parameters:{layout:"padded",controls:{include:["placement","narrowLayout","unstyled"]}},args:{placement:"start",narrowLayout:"stack",unstyled:!1,defaultOpen:!1,toolbar:({open:e,toggle:n})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:n,children:"Filters"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Filters",hidden:!e,className:"pf-push-panel-layout-story-panel",children:r.jsx(i,{children:"Panel content"})}),children:r.jsx(i,{children:"Results stay in view next to the panel."})},argTypes:{placement:{control:"inline-radio",options:["start","end"]},narrowLayout:{control:"inline-radio",options:["stack","preserve"]},unstyled:{control:"boolean"}}},t={},o={args:{defaultOpen:!0}},a={args:{placement:"end",defaultOpen:!0,toolbar:({open:e,toggle:n})=>r.jsx(p,{emphasis:"secondary","aria-expanded":e,onClick:n,children:"Preview"}),panel:({open:e})=>r.jsx("aside",{"aria-label":"Preview",hidden:!e,children:"The selected document appears here."}),children:r.jsx(i,{children:"Continue browsing documents with the preview open."})}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:"{}",...t.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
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
