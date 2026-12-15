import{r as v,j as r}from"./iframe-BsAl6Sa_.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CI0e8AYI.js";import{B}from"./button-DJ6wEnKt.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-UBIc9UXj.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-C4UfTLNB.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-OmSWOyE9.js";import"./dialog-D-ChKSzl.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-C_8E_RTX.js";import"./overlay-events-BvV6MZf3.js";import"./as-child-button-QwwPKF6W.js";import"./AlertDialogTrigger-Dl5Csc2B.js";import"./DialogTrigger-BcjUYcAP.js";import"./useIsoLayoutEffect-M-4Wpauv.js";import"./useRenderElement-gHkvd7fG.js";import"./useOpenInteractionType-DYFXQBf0.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-C1qVtmOK.js";import"./useOnMount-DYUkjYsl.js";import"./useAnimationFrame-gSJXAqu9.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DQDyePqS.js";import"./index-CzcO0qz7.js";import"./index-B9TONg8Z.js";import"./reason-parts-DqKsdC5t.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-BgeSxt39.js";import"./with-selector-DlUVWgFH.js";import"./useValueAsRef-DSRaxZ7I.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-CKZRaLpI.js";import"./useOpenChangeComplete-DtN4XdSP.js";import"./useTransitionStatus-gHQJ3Dxh.js";import"./useValueChanged-2gSlFyzD.js";import"./store-SMXkMIgy.js";import"./useButton-x1zgUIn0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-0TWKCUhR.js";import"./composite-DrRmP47D.js";import"./inertValue-BuS5X-bJ.js";import"./usePopupHandleStore-BVmake-6.js";import"./DialogRoot-DTEt-ALF.js";import"./x-BX3e9e0i.js";import"./createLucideIcon-EFLhlGgX.js";import"./popover-C-Z2KHYL.js";import"./overlay-anchored-BVqjLGo7.js";import"./numeric-defaults-BaDIK_fA.js";import"./slot-s0FdWE8w.js";import"./useRender-LQO7Jkv8.js";import"./TooltipProvider-DRcbEASK.js";import"./safePolygon-Dr-WknvY.js";import"./useFocus-CZJe61-q.js";import"./FloatingPortalLite-D4-AKKtC.js";import"./usePositioner-C5c3j8Uw.js";import"./DirectionContext-DV8-hmN6.js";import"./PopoverPopup-C_Hr_li4.js";import"./useTriggerFocusGuards-BnDrDD1L.js";import"./useTriggerSwitchTransition-B8r0yCUU.js";import"./useAnchoredPopupScrollLock-DGsanrxM.js";import"./ToolbarRootContext-meGvh2jV.js";import"./PreviewCardPopup-Dgl_WvQy.js";import"./use-group-length-BOdTKn4A.js";import"./thumbs-up-C1oKCpR7.js";import"./ban-MK2KGOY9.js";import"./index-B8k91cqS.js";import"./Indicator-Vj8jR3jh.js";import"./Button-BzUGCNZ4.js";import"./loader-circle-0Cnn71lR.js";import"./index-BQtWxsvZ.js";import"./helpers-jgUESqcG.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Di8haGaz.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DKbLMoFc.js";import"./scale-0SVFtMBK.js";import"./flask-conical-5Y_a8LHq.js";import"./square-pen-BLfJr4Tv.js";import"./index-9Q3P_2a1.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
