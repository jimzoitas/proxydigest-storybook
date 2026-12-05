import{j as e}from"./iframe-DzJC_pz5.js";import{f as D,a as w}from"./floating-BNEmHnI0.js";import{c as N}from"./cn-M6QGW1UD.js";import{P as O,a as q,b as A,c as E,d as V}from"./PopoverPopup-C2Pcj2PW.js";import{D as B,b as R,d as I}from"./dialog-B58N3TdH.js";import{B as g}from"./button-DRCxaMDo.js";import{a as W,T as L,b as _,c as F}from"./tooltip-GBGdrPUD.js";import{T as y}from"./text-DBdShd3P.js";import{L as M}from"./label-BwIlEs0H.js";import{I as $}from"./input-M4yfZgoQ.js";import"./preload-helper-PPVm8Dsz.js";import"./clsx-B-dksMZM.js";import"./ReactStore-BQtQpz1U.js";import"./index-C8X9fELO.js";import"./index-dBr8Gtx_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-B8AgFhvu.js";import"./useIsoLayoutEffect-1FWGX0fU.js";import"./useRenderElement-DI-VUEeH.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BUmLZqAk.js";import"./with-selector-CX3UGRYx.js";import"./useTimeout-jQ2bNSMx.js";import"./useOnMount-BSItqQ9r.js";import"./store-Bs9Xlo-v.js";import"./FloatingRootStore-n0L0dsXl.js";import"./useOpenChangeComplete-Cp6n8meT.js";import"./useAnimationFrame-BX10vh-K.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-Wbou1yZJ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useButton-HFbwFBBg.js";import"./useBaseUiId-gQu3TFJH.js";import"./useTriggerFocusGuards-C5T1QZ4F.js";import"./useOpenInteractionType-CbrZB51i.js";import"./useValueAsRef-cxVSMg3j.js";import"./useValueChanged-CBcNcRqB.js";import"./safePolygon-CqChea4Q.js";import"./usePopupHandleStore-J8YKADGY.js";import"./inertValue-e_XlmhIm.js";import"./usePositioner-CD5km3Ji.js";import"./DirectionContext-DbxmK-7G.js";import"./useTriggerSwitchTransition-DfGaiZZH.js";import"./useAnchoredPopupScrollLock-C9Nv9TEl.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BN5ohzPl.js";/* empty css               */import"./x-DMKDY2Qd.js";import"./createLucideIcon-BpZ0CQ0g.js";import"./DialogRoot-C3FoForl.js";import"./DialogTrigger-C-PW8Fip.js";import"./indicator-CloVE2AV.js";import"./Button-CvTGm8Oy.js";import"./loader-circle-C-XQISZq.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-nycc2gke.js";import"./useFocus-Cxo9_t6u.js";import"./FloatingPortalLite-xZ1ua9D2.js";import"./useRender-Dz1yABgN.js";/* empty css                    */import"./Input-DJmd19yF.js";import"./useLabelableId-CAPxboJc.js";const h=O,P=q;function v({className:o,layout:d="content",density:c="default",matchAnchorWidth:n=!1,container:m,side:u="bottom",align:s="center",alignOffset:f,anchor:r,collisionAvoidance:j=w,collisionBoundary:T,collisionPadding:b=D,sticky:S,positionMethod:k,...C}){return e.jsx(A,{container:m,children:e.jsx(E,{className:"pf-popover-positioner",side:u,align:s,alignOffset:f,anchor:r,collisionAvoidance:j,collisionBoundary:T,collisionPadding:b,sticky:S,positionMethod:k,children:e.jsx(V,{className:N("pf-popover",o),"data-layout":d,"data-density":c,"data-match-anchor-width":n||void 0,...C})})})}v.__docgenInfo={description:"The popover surface, portalled and positioned against the trigger (or `anchor`); it flips and shifts to stay on screen.",methods:[],displayName:"PopoverContent",props:{className:{required:!1,tsType:{name:"string"},description:""},layout:{required:!1,tsType:{name:"union",raw:'"content" | "picker"',elements:[{name:"literal",value:'"content"'},{name:"literal",value:'"picker"'}]},description:"",defaultValue:{value:'"content"',computed:!1}},density:{required:!1,tsType:{name:"union",raw:'"default" | "compact"',elements:[{name:"literal",value:'"default"'},{name:"literal",value:'"compact"'}]},description:"",defaultValue:{value:'"default"',computed:!1}},matchAnchorWidth:{required:!1,tsType:{name:"boolean"},description:"Follows the anchor's width and scrolls within the space available on screen.",defaultValue:{value:"false",computed:!1}},container:{required:!1,tsType:{name:'ComponentProps["container"]',raw:'ComponentProps<typeof PopoverPrimitive.Portal>["container"]'},description:"Where the popup is portalled to. Defaults to `document.body`."},side:{defaultValue:{value:'"bottom"',computed:!1},required:!1},align:{defaultValue:{value:'"center"',computed:!1},required:!1},collisionAvoidance:{defaultValue:{value:`{
  side: "flip",
  align: "shift",
  fallbackAxisSide: "none",
}`,computed:!1},required:!1},collisionPadding:{defaultValue:{value:"0",computed:!1},required:!1}}};const ao={title:"Design System Package/Popover",component:h,parameters:{layout:"fullscreen",controls:{include:["modal","side","align","layout","density","matchAnchorWidth"]}},args:{modal:!1,side:"bottom",align:"center",layout:"content",density:"default",matchAnchorWidth:!1},argTypes:{modal:{control:"boolean"},side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},layout:{control:"inline-radio",options:["content","picker"]},density:{control:"inline-radio",options:["default","compact"]},matchAnchorWidth:{name:"Match anchor width",control:"boolean"}},render:o=>e.jsx(z,{...o})},p={},t={args:{open:!0}},l={args:{open:!0,layout:"picker",align:"start"}},a={args:{open:!0,nearEdge:!0}},i={parameters:{controls:{disable:!0}},render:()=>e.jsx(B,{defaultOpen:!0,children:e.jsxs(R,{closeLabel:"Close",children:[e.jsx(I,{children:"Edit recipe"}),e.jsxs("div",{className:"pf-popover-story-row",children:[e.jsxs(h,{defaultOpen:!0,children:[e.jsx(P,{render:e.jsx(g,{emphasis:"secondary"}),children:"Recipe options"}),e.jsx(v,{align:"start",children:e.jsx(x,{})})]}),e.jsx(W,{children:e.jsxs(L,{defaultOpen:!0,children:[e.jsx(_,{render:e.jsx(g,{emphasis:"secondary"}),children:"Status"}),e.jsx(F,{side:"right",children:"Saved two minutes ago"})]})})]})]})})};function z({modal:o,side:d,align:c,layout:n,density:m,matchAnchorWidth:u,open:s,nearEdge:f}){const r=n==="picker";return e.jsx("div",{className:"pf-popover-story-frame","data-near-edge":f||void 0,children:e.jsxs(h,{modal:o,defaultOpen:s,children:[e.jsx(P,{render:e.jsx(g,{emphasis:"secondary"}),children:r?"Choose project":"Recipe options"}),e.jsx(v,{side:d,align:c,layout:n,density:m,matchAnchorWidth:u,"aria-label":r?"Projects":void 0,children:r?e.jsx(G,{}):e.jsx(x,{})})]},String(s))})}function x(){return e.jsxs("div",{className:"pf-popover-story-stack",children:[e.jsx(y,{weight:"semibold",children:"Recipe options"}),e.jsx(y,{tone:"muted",children:"Set the stage for this recipe."}),e.jsxs("div",{className:"pf-popover-story-stack",children:[e.jsx(M,{htmlFor:"story-popover-stage",children:"Stage"}),e.jsx($,{id:"story-popover-stage",defaultValue:"Development"})]})]})}function G(){return e.jsxs("ul",{className:"pf-popover-story-list",children:[e.jsx("li",{children:"Oat drinks"}),e.jsx("li",{children:"Plant-based yogurt"}),e.jsx("li",{children:"Protein bars"})]})}p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:"{}",...p.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...t.parameters?.docs?.source},description:{story:"The popover surface open, for the light and dark screenshots.",...t.parameters?.docs?.description}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    layout: "picker",
    align: "start"
  }
}`,...l.parameters?.docs?.source}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    nearEdge: true
  }
}`,...a.parameters?.docs?.source},description:{story:"Trigger in the bottom-right corner: the popover flips above it and shifts left to stay on screen.",...a.parameters?.docs?.description}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    controls: {
      disable: true
    }
  },
  render: () => <Dialog defaultOpen>
      <DialogContent closeLabel="Close">
        <DialogTitle>Edit recipe</DialogTitle>
        <div className="pf-popover-story-row">
          <Popover defaultOpen>
            <PopoverTrigger render={<Button emphasis="secondary" />}>
              Recipe options
            </PopoverTrigger>
            <PopoverContent align="start">
              <PopoverBody />
            </PopoverContent>
          </Popover>
          <TooltipProvider>
            <Tooltip defaultOpen>
              <TooltipTrigger render={<Button emphasis="secondary" />}>
                Status
              </TooltipTrigger>
              <TooltipContent side="right">
                Saved two minutes ago
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
      </DialogContent>
    </Dialog>
}`,...i.parameters?.docs?.source},description:{story:"A popover and a tooltip opened inside a modal dialog: both portal above the dialog and its backdrop.",...i.parameters?.docs?.description}}};const io=["Playground","Surface","OpenPicker","NearScreenEdge","InDialog"];export{i as InDialog,a as NearScreenEdge,l as OpenPicker,p as Playground,t as Surface,io as __namedExportsOrder,ao as default};
