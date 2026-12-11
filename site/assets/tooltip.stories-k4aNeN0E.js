import{j as r}from"./iframe-net_T0jR.js";import{a as n,T as m,b as d,c as l}from"./tooltip-CoqI463F.js";import{B as c}from"./button-Bd664ZIF.js";import"./preload-helper-PPVm8Dsz.js";import"./tokens-BZQlh9Nq.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./TooltipProvider-nlG-06dD.js";import"./ReactStore-CbHi_Cr3.js";import"./index-wTPs26Fs.js";import"./index-H0eOenwH.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-CffzR5Pa.js";import"./useIsoLayoutEffect-D9kI9QX9.js";import"./useRenderElement-BKpEJYHh.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-DhkBlt-t.js";import"./with-selector-D_zzDilS.js";import"./FloatingRootStore-CbhWKFqI.js";import"./useOpenChangeComplete-CpDm3r58.js";import"./useAnimationFrame-DAcPO0BP.js";import"./useOnMount-NjcTu8LR.js";import"./useTimeout-DUF6Uu4t.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BdGDmEmg.js";import"./store-Crj55sJ1.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useValueAsRef-BJVYUQQy.js";import"./useBaseUiId-aLskPbeq.js";import"./safePolygon-gVApHBD8.js";import"./useFocus-DeNrYLOS.js";import"./usePopupHandleStore-BbEN-HKw.js";import"./FloatingPortalLite-BI2HGBhS.js";import"./usePositioner-DezxryFt.js";import"./DirectionContext-BfVZfbn1.js";import"./indicator-C9QZ8Tmp.js";import"./Button-DLI6VhVP.js";import"./useButton-uGD5l5DG.js";import"./loader-circle-DX7qnagR.js";import"./createLucideIcon-ySfb_Ts9.js";const nr={title:"Design System Package/Tooltip",component:n,parameters:{layout:"fullscreen",controls:{include:["side","align","delay"]}},args:{side:"top",align:"center"},argTypes:{side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},delay:{control:"number"}},render:o=>r.jsx(y,{...o})},s={},a={args:{open:!0}},t={args:{open:!0,nearEdge:!0,side:"right"}},i={parameters:{controls:{include:["delay"]}},render:({delay:o})=>r.jsx("div",{className:"pf-tooltip-story-frame",children:r.jsx(m,{delay:o,children:["Bold","Italic","Underline","Link"].map(e=>r.jsxs(n,{children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:e}),r.jsx(l,{children:`Format as ${e.toLowerCase()}`})]},e))})})};function y({side:o,align:e,delay:g,open:p,nearEdge:u}){return r.jsx("div",{className:"pf-tooltip-story-frame","data-near-edge":u||void 0,children:r.jsx(m,{delay:g,children:r.jsxs(n,{defaultOpen:p,children:[r.jsx(d,{render:r.jsx(c,{emphasis:"secondary"}),children:"Details"}),r.jsx(l,{side:o,align:e,children:"Keyboard and pointer description"})]},String(p))})})}s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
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
