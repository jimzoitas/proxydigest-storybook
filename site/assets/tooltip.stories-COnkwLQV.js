import{j as r}from"./iframe-Bz6VlTM5.js";import{a as n,T as m,b as d,c as l}from"./tooltip-DJdXK7Vw.js";import{B as c}from"./button-CglBfA-T.js";import"./preload-helper-PPVm8Dsz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./TooltipProvider-DqNYgQaf.js";import"./ReactStore-BUKPsTo1.js";import"./index-PnPoBRIJ.js";import"./index-_Lk4XSE6.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-d5lZahW3.js";import"./useIsoLayoutEffect-DAlU-S0Q.js";import"./useRenderElement-Yh9uWtZ9.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DsgDuWnD.js";import"./with-selector-gJhQv1uF.js";import"./FloatingRootStore-B2b5Pyj6.js";import"./useOpenChangeComplete-18IiYclP.js";import"./useAnimationFrame-DK-Smtxy.js";import"./useOnMount-B85C_1At.js";import"./useTimeout-C7YPw5U4.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-C4Jd5KEd.js";import"./store-DZNZGoWn.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-D-jY4A0m.js";import"./useBaseUiId-BWkuU6wJ.js";import"./safePolygon-DcZIKZUS.js";import"./useFocus-DoCP1WuT.js";import"./usePopupHandleStore-DwQ0Z6Kc.js";import"./FloatingPortalLite-IHfpEk45.js";import"./usePositioner-Ca0N6_TK.js";import"./DirectionContext-BXN5c0tO.js";import"./indicator-DUxuENfd.js";import"./Button-BfQYqWB6.js";import"./useButton-nhuOPtwu.js";import"./loader-circle-CPF5cslY.js";import"./createLucideIcon-DN0Yxi88.js";const nr={title:"Design System Package/Tooltip",component:n,parameters:{layout:"fullscreen",controls:{include:["side","align","delay"]}},args:{side:"top",align:"center"},argTypes:{side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},delay:{control:"number"}},render:o=>r.jsx(y,{...o})},s={},a={args:{open:!0}},t={args:{open:!0,nearEdge:!0,side:"right"}},i={parameters:{controls:{include:["delay"]}},render:({delay:o})=>r.jsx("div",{className:"pf-tooltip-story-frame",children:r.jsx(m,{delay:o,children:["Bold","Italic","Underline","Link"].map(e=>r.jsxs(n,{children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:e}),r.jsx(l,{children:`Format as ${e.toLowerCase()}`})]},e))})})};function y({side:o,align:e,delay:g,open:p,nearEdge:u}){return r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":u||void 0,children:r.jsx(m,{delay:g,children:r.jsxs(n,{defaultOpen:p,children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:"Details"}),r.jsx(l,{side:o,align:e,children:"Keyboard and pointer description"})]},String(p))})})}s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...a.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    nearEdge: true,
    side: "right"
  }
}`,...t.parameters?.docs?.source},description:{story:"Trigger in the bottom-right corner: the tooltip flips below or beside it and shifts to stay on screen.",...t.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      include: ["delay"]
    }
  },
  render: ({
    delay
  }) => <div className="pf-tooltip-story-frame">
      <TooltipProvider delay={delay}>
        {["Bold", "Italic", "Underline", "Link"].map(label => <Tooltip key={label}>
            <TooltipTrigger render={<Button emphasis="secondary" />}>
              {label}
            </TooltipTrigger>
            <TooltipContent>{\`Format as \${label.toLowerCase()}\`}</TooltipContent>
          </Tooltip>)}
      </TooltipProvider>
    </div>
}`,...i.parameters?.docs?.source},description:{story:`A delay group: the first tooltip waits for the delay, then moving to a neighbour opens its
tooltip straight away. Hover across the toolbar to try it.`,...i.parameters?.docs?.description}}};const pr=["Playground","Open","NearScreenEdge","DelayGroup"];export{i as DelayGroup,t as NearScreenEdge,a as Open,s as Playground,pr as __namedExportsOrder,nr as default};
