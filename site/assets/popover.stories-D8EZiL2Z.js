import{j as o}from"./iframe-BHTM7ICb.js";import{P as c,a as g,b as u}from"./popover-D9aLu70m.js";import{D as P,b as T,d as b}from"./dialog-XCuX6tDw.js";import{B as p}from"./button-BGBWeV10.js";import{T as S,a as k,b as D,c as C}from"./tooltip-ifaTIxCy.js";import{T as m}from"./text-B0Y5mV-e.js";import{L as O}from"./label-D6i3RGJc.js";import{I as E}from"./input-C_fyTPfz.js";import"./preload-helper-PPVm8Dsz.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./PopoverPopup-BegDvYIe.js";import"./ReactStore-j6EUT8N4.js";import"./index-c-KpwwTE.js";import"./index-BHnBPLL_.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-rs4Ho6Q4.js";import"./useIsoLayoutEffect-DWYTXfjy.js";import"./useRenderElement-DAc_evNv.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BNECF3LD.js";import"./with-selector-B-uzoqSb.js";import"./useTimeout-DTNTl38g.js";import"./useOnMount-D8dnaa7J.js";import"./store-Da_0VK7u.js";import"./FloatingRootStore-BZS18lq2.js";import"./useOpenChangeComplete-BakFGN74.js";import"./useAnimationFrame-BWFXTg9O.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-gFK3WbZy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useButton-DE3X1SSh.js";import"./useBaseUiId-DWTfcxuz.js";import"./useTriggerFocusGuards-DHGTsR0y.js";import"./useOpenInteractionType-BE8N5s9f.js";import"./useValueAsRef-CRQZ4rPz.js";import"./useValueChanged-BumPvHZR.js";import"./safePolygon-Bn5ZXwCl.js";import"./usePopupHandleStore-B8Si4Gct.js";import"./inertValue-1sdK9tIp.js";import"./usePositioner-2TKNVUWI.js";import"./DirectionContext-Byd0PSVg.js";import"./useTriggerSwitchTransition-XPU3Ei6Z.js";import"./useAnchoredPopupScrollLock-CfO053qD.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-BIeCjaT1.js";/* empty css               */import"./x-C3CR4xBS.js";import"./createLucideIcon-Dyjsqi2X.js";import"./DialogRoot-BXN-E7Nj.js";import"./DialogTrigger-DZ4cBQRw.js";import"./indicator-D-FILi-d.js";import"./Button-DhaVe3Pc.js";import"./loader-circle-Dr6-wuvG.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-D6HmEtde.js";import"./useFocus-BghVD749.js";import"./FloatingPortalLite-C0ZzjZWB.js";import"./useRender-UUjKcALz.js";/* empty css                    */import"./Input-CG5jyXt4.js";import"./useLabelableId-Ca7bOvqa.js";const Jo={title:"Design System Package/Popover",component:c,parameters:{layout:"fullscreen",controls:{include:["modal","side","align","layout","density","matchAnchorWidth"]}},args:{modal:!1,side:"bottom",align:"center",layout:"content",density:"default",matchAnchorWidth:!1},argTypes:{modal:{control:"boolean"},side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},layout:{control:"inline-radio",options:["content","picker"]},density:{control:"inline-radio",options:["default","compact"]},matchAnchorWidth:{name:"Match anchor width",control:"boolean"}},render:n=>o.jsx(N,{...n})},i={},r={args:{open:!0}},s={args:{open:!0,layout:"picker",align:"start"}},e={args:{open:!0,nearEdge:!0}},t={parameters:{controls:{disable:!0}},render:()=>o.jsx(P,{defaultOpen:!0,children:o.jsxs(T,{closeLabel:"Close",children:[o.jsx(b,{children:"Edit recipe"}),o.jsxs("div",{className:"pf-popover-story-row",children:[o.jsxs(c,{defaultOpen:!0,children:[o.jsx(g,{render:o.jsx(p,{emphasis:"secondary"}),children:"Recipe options"}),o.jsx(u,{align:"start",children:o.jsx(h,{})})]}),o.jsx(S,{children:o.jsxs(k,{defaultOpen:!0,children:[o.jsx(D,{render:o.jsx(p,{emphasis:"secondary"}),children:"Status"}),o.jsx(C,{side:"right",children:"Saved two minutes ago"})]})})]})]})})};function N({modal:n,side:f,align:v,layout:l,density:x,matchAnchorWidth:j,open:d,nearEdge:y}){const a=l==="picker";return o.jsx("div",{className:"pf-popover-story-frame","data-near-edge":y||void 0,children:o.jsxs(c,{modal:n,defaultOpen:d,children:[o.jsx(g,{render:o.jsx(p,{emphasis:"secondary"}),children:a?"Choose project":"Recipe options"}),o.jsx(u,{side:f,align:v,layout:l,density:x,matchAnchorWidth:j,"aria-label":a?"Projects":void 0,children:a?o.jsx(w,{}):o.jsx(h,{})})]},String(d))})}function h(){return o.jsxs("div",{className:"pf-popover-story-stack",children:[o.jsx(m,{weight:"semibold",children:"Recipe options"}),o.jsx(m,{tone:"muted",children:"Set the stage for this recipe."}),o.jsxs("div",{className:"pf-popover-story-stack",children:[o.jsx(O,{htmlFor:"story-popover-stage",children:"Stage"}),o.jsx(E,{id:"story-popover-stage",defaultValue:"Development"})]})]})}function w(){return o.jsxs("ul",{className:"pf-popover-story-list",children:[o.jsx("li",{children:"Oat drinks"}),o.jsx("li",{children:"Plant-based yogurt"}),o.jsx("li",{children:"Protein bars"})]})}i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:"{}",...i.parameters?.docs?.source}}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...r.parameters?.docs?.source},description:{story:"The popover surface open, for the light and dark screenshots.",...r.parameters?.docs?.description}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    layout: "picker",
    align: "start"
  }
}`,...s.parameters?.docs?.source}}};e.parameters={...e.parameters,docs:{...e.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    nearEdge: true
  }
}`,...e.parameters?.docs?.source},description:{story:"Trigger in the bottom-right corner: the popover flips above it and shifts left to stay on screen.",...e.parameters?.docs?.description}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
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
}`,...t.parameters?.docs?.source},description:{story:"A popover and a tooltip opened inside a modal dialog: both portal above the dialog and its backdrop.",...t.parameters?.docs?.description}}};const Ko=["Playground","Surface","OpenPicker","NearScreenEdge","InDialog"];export{t as InDialog,e as NearScreenEdge,s as OpenPicker,i as Playground,r as Surface,Ko as __namedExportsOrder,Jo as default};
