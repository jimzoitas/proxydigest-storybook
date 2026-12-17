import{r as v,j as r}from"./iframe-8tNZV8IJ.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-C0eHDZzY.js";import{B}from"./button-BxnSsSOG.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-DkCrwM0f.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-Brlp6S26.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-BIQeSogb.js";import"./dialog-DEpfAHXx.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DErQX5UU.js";import"./overlay-events-_uonPcM0.js";import"./as-child-button-CRWQLPK8.js";import"./AlertDialogTrigger-B-BK9O3c.js";import"./DialogTrigger-BX-mUGgm.js";import"./useIsoLayoutEffect-jgCkyva-.js";import"./useRenderElement-GtHj1aqf.js";import"./useOpenInteractionType-6R1xiEIV.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-B4N2b5wq.js";import"./useOnMount-B6MmVUgy.js";import"./useAnimationFrame-Bmkl5miu.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-BwT4M5AB.js";import"./index-BF185eGC.js";import"./index-Uahv2QxO.js";import"./reason-parts-Cov85E2v.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-DrI51PYI.js";import"./with-selector-CmbLLg-f.js";import"./useValueAsRef-ouEAwrOB.js";import"./FloatingRootStore-DPh5OKxh.js";import"./useOpenChangeComplete-BQbYMbwR.js";import"./useTransitionStatus-Bo_ZJ5Th.js";import"./useValueChanged-uttbOMba.js";import"./store-BBC9MQ9Z.js";import"./useButton-DnIU5dO5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-D3pNkOp5.js";import"./composite-DrRmP47D.js";import"./inertValue-DPIwG_Iq.js";import"./usePopupHandleStore-BhwDj0Kx.js";import"./DialogRoot-5RBfcqGD.js";import"./x-l-0VL6Ri.js";import"./createLucideIcon-1Q_U0Jfj.js";import"./popover-DYUS_M58.js";import"./overlay-anchored-DR-WJRu_.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-CHAyvsjJ.js";import"./useRender-C6wwvMOj.js";import"./TooltipProvider-DRdS6M30.js";import"./safePolygon-Vtnds-sq.js";import"./useFocus-DVmavEY1.js";import"./FloatingPortalLite-ColoJukl.js";import"./usePositioner-dEnW9z9o.js";import"./DirectionContext-Dwvp0TYC.js";import"./PopoverPopup-BOB7JPBZ.js";import"./useTriggerFocusGuards-DeKKQi9N.js";import"./useTriggerSwitchTransition-CaRLWTPa.js";import"./useAnchoredPopupScrollLock-CKQKZbjZ.js";import"./ToolbarRootContext-B4FmVHvK.js";import"./PreviewCardPopup-BgCFHI8K.js";import"./use-group-length-C44UZ7zF.js";import"./thumbs-up-DIciHbwY.js";import"./ban-Cgp5HwMr.js";import"./index-B8k91cqS.js";import"./Indicator-D9PX2RBv.js";import"./Button-BjJUZJw9.js";import"./loader-circle-DwPUxxCi.js";import"./index-BQtWxsvZ.js";import"./helpers-D_OpTxkq.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BIdw5H2F.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BS5-r5_I.js";import"./scale-CWt_3-B1.js";import"./flask-conical-D2-PF5Gx.js";import"./square-pen-C5s56e2G.js";import"./index-fQUQ79J-.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source},description:{story:"Stable source specimen; no authored play changes its initial anatomy.",...s.parameters?.docs?.description}}};const mt=["Playground","PositiveSelection","NegativeSelection","Pending","RegulatoryReasons","AnatomySelected"];export{s as AnatomySelected,d as NegativeSelection,l as Pending,p as Playground,m as PositiveSelection,u as RegulatoryReasons,mt as __namedExportsOrder,pt as default};
