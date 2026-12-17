import{r as v,j as r}from"./iframe-rrSocka_.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BWiQ5neB.js";import{B}from"./button-DW4ll7fV.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-bVqdVMHv.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-1cCixorG.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-CgpR5iaE.js";import"./dialog-CzdH5uhA.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-Dd0sUwqg.js";import"./overlay-events-BHZAyOyB.js";import"./as-child-button-uNlhXTou.js";import"./AlertDialogTrigger-lB2Oi748.js";import"./DialogTrigger-BbpSYsDT.js";import"./useIsoLayoutEffect-CE65v6or.js";import"./useRenderElement-BFObgOOW.js";import"./useOpenInteractionType-Biqa_lGn.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-DENFLKEO.js";import"./useOnMount-BZTwmXZB.js";import"./useAnimationFrame-CN0VQa6R.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Bh0GOZ_3.js";import"./index-DIg7h-xP.js";import"./index-C3GEyLXd.js";import"./reason-parts-CICH0yrE.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-C_bCtbBT.js";import"./with-selector-gC4nVrun.js";import"./useValueAsRef-DiRETjf5.js";import"./FloatingRootStore-BJuPvnf1.js";import"./useOpenChangeComplete-hWzgIg0q.js";import"./useTransitionStatus-DdDUYgeE.js";import"./useValueChanged-BCidX2_9.js";import"./store-BNNKjPVJ.js";import"./useButton-DwAMj3wM.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DeD9fSln.js";import"./composite-DrRmP47D.js";import"./inertValue-vsbZtLiv.js";import"./usePopupHandleStore-Dt8T1uC-.js";import"./DialogRoot-BM6CXc32.js";import"./x-DDKDD65S.js";import"./createLucideIcon-BRKMT2FJ.js";import"./popover-DeOO1m_e.js";import"./overlay-anchored-Dyodlhcn.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot-CXsBT-f0.js";import"./useRender-1-w79iKS.js";import"./TooltipProvider-CFi8OVn8.js";import"./safePolygon-71G7SXed.js";import"./useFocus-J-86Ycvi.js";import"./FloatingPortalLite-AbTqXInH.js";import"./usePositioner-CxiHcXbI.js";import"./DirectionContext-uCzQZ_cT.js";import"./PopoverPopup-Bm_25eon.js";import"./useTriggerFocusGuards-CSXvLRNd.js";import"./useTriggerSwitchTransition-bZpocPRi.js";import"./useAnchoredPopupScrollLock-vpyl6Xjt.js";import"./ToolbarRootContext-BfRJLu0u.js";import"./PreviewCardPopup-BhrPhplp.js";import"./use-group-length-B_vYspnT.js";import"./thumbs-up-UOV56_DB.js";import"./ban-DymDSCgs.js";import"./index-B8k91cqS.js";import"./Indicator-Cbv7a5zi.js";import"./Button-MT1bCCMa.js";import"./loader-circle-CfA4bhB0.js";import"./index-BQtWxsvZ.js";import"./helpers-CsXokMoD.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DA7XLTRH.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Fpy9F5_g.js";import"./scale-B6YS97Xe.js";import"./flask-conical-Dt-kz-RQ.js";import"./square-pen-Vec01lDz.js";import"./index-Dl612GLI.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
