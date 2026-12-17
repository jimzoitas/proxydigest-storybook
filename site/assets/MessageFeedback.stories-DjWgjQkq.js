import{r as v,j as r}from"./iframe-CSwKCiWt.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CQhiaxZO.js";import{B}from"./button-4EPexUOk.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-B-Tc_oeX.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-DYTfTKpu.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-81FZJAwd.js";import"./dialog-XVP8QUew.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CUCFVmnZ.js";import"./overlay-events-BCYgYueL.js";import"./as-child-button-BI_bb3jP.js";import"./AlertDialogTrigger-C_fNHBpE.js";import"./DialogTrigger-zrNUcoHn.js";import"./useIsoLayoutEffect-B70VYaf3.js";import"./useRenderElement-kaOlvAuP.js";import"./useOpenInteractionType-Bkob4PZY.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BnTMAoa1.js";import"./useOnMount-CcmD3yUM.js";import"./useAnimationFrame-B7hURQGq.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-D0Jn7Jj9.js";import"./index-DH6ral8c.js";import"./index-DkKPD0Qc.js";import"./reason-parts-Bq_EJ1Po.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-zl6JG1AP.js";import"./with-selector-21yrGHp_.js";import"./useValueAsRef-DL5quo_L.js";import"./FloatingRootStore-DD-hDvLi.js";import"./useOpenChangeComplete-D_4hoioE.js";import"./useTransitionStatus-6lOLz1jz.js";import"./useValueChanged-CAb8i_Up.js";import"./store-B4TRBeOG.js";import"./useButton-Dt-HHOtk.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DqpV9yvE.js";import"./composite-DrRmP47D.js";import"./inertValue-DppvVQVl.js";import"./usePopupHandleStore-DeBamNjF.js";import"./DialogRoot-HtejG1iA.js";import"./x-BiE8t_tc.js";import"./createLucideIcon-BZC9mEID.js";import"./popover-TvjakliS.js";import"./overlay-anchored-C87AKvhu.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-DRVc6_wo.js";import"./useRender-s_W4wpPB.js";import"./TooltipProvider-Dz88gdsC.js";import"./safePolygon-Ce55h_tB.js";import"./useFocus-Ccisrb92.js";import"./FloatingPortalLite-C9n4Y8ae.js";import"./usePositioner-BU9IMmTE.js";import"./DirectionContext-DQIb4_vh.js";import"./PopoverPopup-nqciPSlk.js";import"./useTriggerFocusGuards-BxE1dL5D.js";import"./useTriggerSwitchTransition-B14HcAuI.js";import"./useAnchoredPopupScrollLock-BCKxW6Ur.js";import"./ToolbarRootContext-DKE3qUU1.js";import"./PreviewCardPopup-uEqvltQB.js";import"./use-group-length-CxVXp8Md.js";import"./thumbs-up-uI6Ri5-d.js";import"./ban-ojO66f4W.js";import"./index-B8k91cqS.js";import"./Indicator-C7IwzMrO.js";import"./Button-DVwk6l0-.js";import"./loader-circle-DsPy03Kv.js";import"./index-BQtWxsvZ.js";import"./helpers-B4eR2w2E.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Dq5mYixt.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BEbV7TvT.js";import"./scale-Ctk3e7bE.js";import"./flask-conical-BGTJLSVu.js";import"./square-pen-D60zxd4R.js";import"./index-Df_tzK4w.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
