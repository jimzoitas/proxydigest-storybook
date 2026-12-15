import{r as v,j as r}from"./iframe-DqNC_tlw.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DK2HXwCN.js";import{B}from"./button-ChFDYuf9.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-nL9dUvQf.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-B0YWkM2B.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-DHtfto58.js";import"./dialog-_DUnfYm9.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-B-CNFWtj.js";import"./overlay-events-BqL4nzDx.js";import"./as-child-button-DI1hO39v.js";import"./AlertDialogTrigger-D8EyI2YM.js";import"./DialogTrigger-D8xxdJo2.js";import"./useIsoLayoutEffect-EzCssmyF.js";import"./useRenderElement-CcpAQ9aQ.js";import"./useOpenInteractionType-BQ4yhFdB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-B-OZUzqg.js";import"./useOnMount-BqYqLAen.js";import"./useAnimationFrame-BIUgbLzP.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DJ-3Le2q.js";import"./index-B4zIzd6z.js";import"./index-DkcQbpoe.js";import"./reason-parts-CM5T-c6A.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-WZ7S1QoX.js";import"./with-selector-B7qxnJ4r.js";import"./useValueAsRef-DOFESRJM.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BzQ5T8qA.js";import"./useOpenChangeComplete-c0epT2Oe.js";import"./useTransitionStatus-BUYQvmnA.js";import"./useValueChanged-CuUG9eYr.js";import"./store-Bk1Fh4_-.js";import"./useButton-BWIwkOKy.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CuZkhRxE.js";import"./composite-DrRmP47D.js";import"./inertValue-HZvaOBeU.js";import"./usePopupHandleStore-Da_7loOc.js";import"./DialogRoot-D2X1M7ZR.js";import"./x-DS9YF_dJ.js";import"./createLucideIcon-BppfebZd.js";import"./popover-CBX4db1r.js";import"./overlay-anchored-C5zAmrwh.js";import"./numeric-defaults-DQKumqOc.js";import"./slot-Yp75R-NM.js";import"./useRender-DraDHNg4.js";import"./TooltipProvider-r27Ql19-.js";import"./safePolygon-Bh8GRAow.js";import"./useFocus-C1UI0sns.js";import"./FloatingPortalLite-2ch51lbf.js";import"./usePositioner-DMfT9GMf.js";import"./DirectionContext-isFc8ise.js";import"./PopoverPopup-C4iYhQN1.js";import"./useTriggerFocusGuards-Bm7ak4D1.js";import"./useTriggerSwitchTransition-B49VMVg2.js";import"./useAnchoredPopupScrollLock-Bj8rPWyH.js";import"./ToolbarRootContext-B8OyXvfS.js";import"./PreviewCardPopup-CdIlwAL6.js";import"./use-group-length-BMMtw0O-.js";import"./thumbs-up-B8nrVlAG.js";import"./ban-i-QBMXVF.js";import"./index-B8k91cqS.js";import"./Indicator-C3-NatPe.js";import"./Button-BFJ4AWzm.js";import"./loader-circle-BeNSxssc.js";import"./index-BQtWxsvZ.js";import"./helpers-Bb71jTdQ.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-XZ7foR3D.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-eJqsGkS8.js";import"./scale-BE49pUQT.js";import"./flask-conical-8naTRXxD.js";import"./square-pen-DHARg_Xe.js";import"./index-lq14H2bg.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
