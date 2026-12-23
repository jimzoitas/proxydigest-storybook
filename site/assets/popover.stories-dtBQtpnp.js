import{j as e}from"./iframe-Dp9CunYc.js";import{P as i,b as c,a as m}from"./popover-DUALFHao.js";import{D as T,b as C,d as S}from"./dialog-B3KGcJcN.js";import{B as r}from"./button-CrshvOzN.js";import{c as w,T as k,a as B,b as O}from"./tooltip-BQc4FxqC.js";import{T as d}from"./text-BAjiYMjt.js";import{L as D}from"./label-CtkbkBKa.js";import{I as W}from"./input-BY0pYjyM.js";import"./preload-helper-PPVm8Dsz.js";import"./floating-BNEmHnI0.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./PopoverPopup-CdYhZ0yJ.js";import"./ReactStore-BqCUYbdN.js";import"./index-BkFKpZNR.js";import"./index-CHo2YtzX.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DBE8CJDB.js";import"./useIsoLayoutEffect-QOxjTB-R.js";import"./useRenderElement-BMQS2B-O.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DLbvVs2C.js";import"./with-selector-B96TrdsV.js";import"./useTimeout-CmSkCxUl.js";import"./useOnMount-CfUXkhXA.js";import"./store-CdYxoY1W.js";import"./FloatingRootStore-BCaye518.js";import"./useOpenChangeComplete-Xtsln21q.js";import"./useAnimationFrame-BuJhLcAI.js";import"./useTransitionStatus-DqvTOJn5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useButton-BaklwHI2.js";import"./useBaseUiId-DVRZtKqT.js";import"./useTriggerFocusGuards-mPxyUTgm.js";import"./useOpenInteractionType-4VeHqc5Z.js";import"./useValueAsRef-CGJqoy0V.js";import"./useValueChanged-Ue9AWlmU.js";import"./safePolygon-tihxrnEv.js";import"./usePopupHandleStore-C1_iQK-d.js";import"./inertValue-DmSPlSIX.js";import"./usePositioner-gE9mUoWB.js";import"./DirectionContext-BwWkOPBU.js";import"./useTriggerSwitchTransition-BSakd58q.js";import"./useAnchoredPopupScrollLock-CyA_i-iN.js";import"./composite-DrRmP47D.js";import"./ToolbarRootContext-CLb7Wl5a.js";/* empty css               */import"./x-BEBi45P6.js";import"./createLucideIcon-DU9i4hvi.js";import"./DialogRoot-D4viOY6C.js";import"./DialogTrigger-Dy95gGXX.js";import"./loader-circle-DHVtqhpk.js";import"./sparkle-CZo3AgRa.js";import"./plus-C14hpwmK.js";import"./sparkles-BOr_EnQn.js";import"./indicator-DfmaPyC-.js";import"./Button-Bn8Tvfyn.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-DSr-y5Sr.js";import"./useFocus-BA4Wv5H9.js";import"./FloatingPortalLite-DWEGh3O_.js";import"./useRender-Cukr7Sc1.js";/* empty css                    */import"./Input-BCbxXYw-.js";import"./useSetFieldFocused-BKaLimBJ.js";const Qe={title:"Design System Package/Popover",component:i,parameters:{layout:"fullscreen",controls:{include:["modal","side","align","layout","density","matchAnchorWidth"]}},args:{modal:!1,side:"bottom",align:"center",layout:"content",density:"default",matchAnchorWidth:!1},argTypes:{modal:{control:"boolean"},side:{control:"select",options:["top","right","bottom","left"]},align:{control:"inline-radio",options:["start","center","end"]},layout:{control:"inline-radio",options:["content","picker"]},density:{control:"inline-radio",options:["default","compact"]},matchAnchorWidth:{name:"Match anchor width",control:"boolean"}},render:u=>e.jsx(A,{...u})},s={},t={args:{open:!0}},a={args:{open:!0,layout:"picker",align:"start"}},o={args:{open:!0,nearEdge:!0}},n={parameters:{controls:{disable:!0}},render:()=>e.jsx(T,{defaultOpen:!0,children:e.jsxs(C,{closeLabel:"Close",children:[e.jsx(S,{children:"Edit recipe"}),e.jsxs("div",{className:"pf-popover-story-row",children:[e.jsxs(i,{defaultOpen:!0,children:[e.jsx(c,{render:e.jsx(r,{emphasis:"secondary"}),children:"Recipe options"}),e.jsx(m,{align:"start",children:e.jsx(v,{})})]}),e.jsx(w,{children:e.jsxs(k,{defaultOpen:!0,children:[e.jsx(B,{render:e.jsx(r,{emphasis:"secondary"}),children:"Status"}),e.jsx(O,{side:"right",children:"Saved two minutes ago"})]})})]})]})})};function A({modal:u,side:f,align:j,layout:g,density:y,matchAnchorWidth:P,open:x,nearEdge:b}){const h=g==="picker";return e.jsx("div",{className:"pf-popover-story-frame","data-near-edge":b||void 0,children:e.jsxs(i,{modal:u,defaultOpen:x,children:[e.jsx(c,{render:e.jsx(r,{emphasis:"secondary"}),children:h?"Choose project":"Recipe options"}),e.jsx(m,{side:f,align:j,layout:g,density:y,matchAnchorWidth:P,"aria-label":h?"Projects":void 0,children:h?e.jsx(E,{}):e.jsx(v,{})})]},String(x))})}function v(){return e.jsxs("div",{className:"pf-popover-story-stack",children:[e.jsx(d,{weight:"semibold",children:"Recipe options"}),e.jsx(d,{tone:"muted",children:"Set the stage for this recipe."}),e.jsxs("div",{className:"pf-popover-story-stack",children:[e.jsx(D,{htmlFor:"story-popover-stage",children:"Stage"}),e.jsx(W,{id:"story-popover-stage",defaultValue:"Development"})]})]})}function E(){return e.jsxs("ul",{className:"pf-popover-story-list",children:[e.jsx("li",{children:"Oat drinks"}),e.jsx("li",{children:"Plant-based yogurt"}),e.jsx("li",{children:"Protein bars"})]})}const p={render:()=>e.jsxs(i,{defaultOpen:!0,children:[e.jsx(c,{children:"Choose columns"}),e.jsxs(m,{density:"tight",width:"menu",children:[e.jsxs(r,{type:"button",fullWidth:!0,align:"between",emphasis:"tertiary",children:["Amount ",e.jsx("span",{children:"Shown"})]}),e.jsxs(r,{type:"button",fullWidth:!0,align:"between",emphasis:"tertiary",children:["Yield ",e.jsx("span",{children:"Hidden"})]})]})]})},l={render:()=>e.jsxs(i,{defaultOpen:!0,children:[e.jsx(c,{children:"Compare costs"}),e.jsxs(m,{width:"wide",stack:!0,align:"start",children:[e.jsx(d,{variant:"subtitle",children:"Choose the ingredient cost"}),e.jsx(d,{tone:"muted",lines:1,children:"Oat concentrate, 1 kg"}),e.jsxs(r,{fullWidth:!0,align:"between",emphasis:"tertiary",children:["Supplier A ",e.jsx("span",{children:"€3.10"})]}),e.jsxs(r,{fullWidth:!0,align:"between",emphasis:"tertiary",children:["Supplier B ",e.jsx("span",{children:"€3.50"})]})]})]})};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:"{}",...s.parameters?.docs?.source}}};t.parameters={...t.parameters,docs:{...t.parameters?.docs,source:{originalSource:`{
  args: {
    open: true
  }
}`,...t.parameters?.docs?.source},description:{story:"The popover surface open, for the light and dark screenshots.",...t.parameters?.docs?.description}}};a.parameters={...a.parameters,docs:{...a.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    layout: "picker",
    align: "start"
  }
}`,...a.parameters?.docs?.source}}};o.parameters={...o.parameters,docs:{...o.parameters?.docs,source:{originalSource:`{
  args: {
    open: true,
    nearEdge: true
  }
}`,...o.parameters?.docs?.source},description:{story:"Trigger in the bottom-right corner: the popover flips above it and shifts left to stay on screen.",...o.parameters?.docs?.description}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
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
}`,...n.parameters?.docs?.source},description:{story:"A popover and a tooltip opened inside a modal dialog: both portal above the dialog and its backdrop.",...n.parameters?.docs?.description}}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: () => <Popover defaultOpen>
      <PopoverTrigger>Choose columns</PopoverTrigger>
      <PopoverContent density="tight" width="menu">
        <Button type="button" fullWidth align="between" emphasis="tertiary">
          Amount <span>Shown</span>
        </Button>
        <Button type="button" fullWidth align="between" emphasis="tertiary">
          Yield <span>Hidden</span>
        </Button>
      </PopoverContent>
    </Popover>
}`,...p.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  render: () => <Popover defaultOpen>
      <PopoverTrigger>Compare costs</PopoverTrigger>
      <PopoverContent width="wide" stack align="start">
        <Text variant="subtitle">Choose the ingredient cost</Text>
        <Text tone="muted" lines={1}>
          Oat concentrate, 1 kg
        </Text>
        <Button fullWidth align="between" emphasis="tertiary">
          Supplier A <span>€3.10</span>
        </Button>
        <Button fullWidth align="between" emphasis="tertiary">
          Supplier B <span>€3.50</span>
        </Button>
      </PopoverContent>
    </Popover>
}`,...l.parameters?.docs?.source}}};const Ue=["Playground","Surface","OpenPicker","NearScreenEdge","InDialog","ColumnMenu","CostPicker"];export{p as ColumnMenu,l as CostPicker,n as InDialog,o as NearScreenEdge,a as OpenPicker,s as Playground,t as Surface,Ue as __namedExportsOrder,Qe as default};
