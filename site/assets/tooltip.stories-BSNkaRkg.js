import{j as r}from"./iframe-CdpVN9wH.js";import{a as n,T as m,b as d,c as l}from"./tooltip-sX4LlBu2.js";import{B as c}from"./button-ogDzQ5SU.js";import"./preload-helper-PPVm8Dsz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./TooltipProvider-CPnZ5CCh.js";import"./ReactStore-CQ2Sutuq.js";import"./index-JkNnwkWU.js";import"./index-xvxIdIPZ.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DttQ9hEZ.js";import"./useIsoLayoutEffect-BtsMIpbh.js";import"./useRenderElement-DBh3SJYf.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-uOuTYgPb.js";import"./with-selector-pwXqxR0h.js";import"./FloatingRootStore-Bu9MN2yG.js";import"./useOpenChangeComplete-Dte5zK-w.js";import"./useAnimationFrame-B1dn9ajy.js";import"./useOnMount-wFzcsaiJ.js";import"./useTimeout-C1EDdKq2.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-DHSE8NxT.js";import"./store-Cr95grbr.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BSIW5xxb.js";import"./useBaseUiId-C5fFcxg3.js";import"./safePolygon-DWwbCXne.js";import"./useFocus-NaxlxxIK.js";import"./usePopupHandleStore-DYxiH2o4.js";import"./FloatingPortalLite-LNUAdHXG.js";import"./usePositioner-w21v98PR.js";import"./DirectionContext-HpO7snNv.js";import"./indicator-D72TAh4m.js";import"./Button-BQz2HcXR.js";import"./useButton-Z0J-omoZ.js";import"./loader-circle-CDW2E3ma.js";import"./createLucideIcon-Bx4kiNr9.js";const nr={title:"Design System Package/Tooltip",component:n,parameters:{layout:"fullscreen",controls:{include:["side","align","delay"]}},args:{side:"top",align:"center"},argTypes:{side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},delay:{control:"number"}},render:o=>r.jsx(y,{...o})},s={},a={args:{open:!0}},t={args:{open:!0,nearEdge:!0,side:"right"}},i={parameters:{controls:{include:["delay"]}},render:({delay:o})=>r.jsx("div",{className:"pf-tooltip-story-frame",children:r.jsx(m,{delay:o,children:["Bold","Italic","Underline","Link"].map(e=>r.jsxs(n,{children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:e}),r.jsx(l,{children:`Format as ${e.toLowerCase()}`})]},e))})})};function y({side:o,align:e,delay:g,open:p,nearEdge:u}){return r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":u||void 0,children:r.jsx(m,{delay:g,children:r.jsxs(n,{defaultOpen:p,children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:"Details"}),r.jsx(l,{side:o,align:e,children:"Keyboard and pointer description"})]},String(p))})})}s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
