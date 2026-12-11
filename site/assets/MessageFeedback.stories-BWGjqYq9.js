import{r as v,j as r}from"./iframe-D5_-_7b-.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CWBxA26a.js";import{B}from"./button-B-1Y6ZFU.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-CHj9aozr.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-B7NOz-op.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-B9AwB_HJ.js";import"./dialog-CsOL3_-H.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BhFm_Bhh.js";import"./overlay-events-vfO38btz.js";import"./as-child-button-CePUMDm1.js";import"./AlertDialogTrigger-BCVfUTcn.js";import"./DialogTrigger-CU1Ot4zS.js";import"./useIsoLayoutEffect-DW-Qtnzg.js";import"./useRenderElement-DizQH-lk.js";import"./useOpenInteractionType-DchFalSb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-CtmQKy2y.js";import"./useOnMount-BiORA3HB.js";import"./useAnimationFrame-CAmTLbA9.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-BDTZwqMU.js";import"./index-j_raf0my.js";import"./index-Cg44na39.js";import"./reason-parts-BcpASX9V.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-fRw4DeQi.js";import"./with-selector-DLC24Vbx.js";import"./useValueAsRef-BPmmDdZL.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-DOIRT6zv.js";import"./useOpenChangeComplete-B-z6Gomc.js";import"./useTransitionStatus-Cz3AhB68.js";import"./useValueChanged-Bi4jDh3J.js";import"./store-B9dN9T5m.js";import"./useButton-N2ogYsly.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CAAr7KqR.js";import"./composite-DrRmP47D.js";import"./inertValue-DswLe6_6.js";import"./usePopupHandleStore-DBihsyNl.js";import"./DialogRoot-O5fx52bt.js";import"./x-cXOneqUd.js";import"./createLucideIcon-DnJSehmv.js";import"./popover-BjSDArMr.js";import"./overlay-anchored-BOaodx3O.js";import"./numeric-defaults-ob1_9KxY.js";import"./slot-Dql3YBFn.js";import"./useRender-BjZLshrO.js";import"./TooltipProvider-CjncBO0w.js";import"./safePolygon-BDDBi4Sz.js";import"./useFocus-BUeUSxEy.js";import"./FloatingPortalLite-BBTWPUQP.js";import"./usePositioner-Cr8c7bYn.js";import"./DirectionContext-BYwSUOap.js";import"./PopoverPopup-BemlRi5S.js";import"./useTriggerFocusGuards-Lbowv5wb.js";import"./useTriggerSwitchTransition-DLVWkHe0.js";import"./useAnchoredPopupScrollLock-CAwcmW03.js";import"./ToolbarRootContext-UiahR-x0.js";import"./PreviewCardPopup-Dd_UA0gO.js";import"./use-group-length-BjgmojyH.js";import"./thumbs-up-BSvAUVS2.js";import"./ban-DokkYuLv.js";import"./index-B8k91cqS.js";import"./Indicator-DFdfAGib.js";import"./Button-DtSPK8_9.js";import"./loader-circle-C_xMNBxc.js";import"./index-BQtWxsvZ.js";import"./helpers-BdMCtwWn.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-DXW96JX2.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Bp46xeYM.js";import"./scale-e6PGT0sn.js";import"./flask-conical-Px_H1bua.js";import"./square-pen-BgGOm4L3.js";import"./index-CVOS4rCx.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  play: async ({
    canvasElement,
    args
  }) => {
    const c = within(canvasElement);
    await userEvent.click(c.getByRole("button", {
      name: "Positive feedback"
    }));
    await userEvent.click(within(document.body).getByRole("button", {
      name: getFeedbackOptions(args.scope, "positive")[0].label
    }));
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await userEvent.click(c.getByRole("button", {
      name: "Clear local feedback"
    }));
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeEnabled();
  }
}`,...p.parameters?.docs?.source}}};m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    const button = c.getByRole("button", {
      name: "Positive feedback"
    });
    await expect(button).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(button);
    await expect(c.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending");
  }
}`,...m.parameters?.docs?.source}}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "negative"
  }
}`,...d.parameters?.docs?.source}}};l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: {
    pending: true
  },
  play: async ({
    canvasElement
  }) => {
    const c = within(canvasElement);
    await expect(c.getByRole("button", {
      name: "Positive feedback"
    })).toBeDisabled();
    await expect(c.getByRole("button", {
      name: "Negative feedback"
    })).toBeDisabled();
  }
}`,...l.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    scope: WebSocketScopeSchema.enum.regulatory_agent
  }
}`,...u.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  args: {
    selected: "positive"
  }
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const dt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,dt as __namedExportsOrder,mt as default};
