import{r as v,j as r}from"./iframe-tkSE8R2S.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DF17Pzss.js";import{B}from"./button-b82124hy.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-CiMDwnY1.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-DgeBnhZv.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-uFTdVKfL.js";import"./dialog-BY5H5RGU.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DaMZnPXl.js";import"./overlay-events-Bwpt18Vd.js";import"./as-child-button-B62RQuji.js";import"./AlertDialogTrigger-CIu34a8f.js";import"./DialogTrigger-BthkXgpb.js";import"./useIsoLayoutEffect-2lx47PWU.js";import"./useRenderElement-BmzAvjTt.js";import"./useOpenInteractionType-TWdx80wI.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-ClEssGrW.js";import"./useOnMount-aVdxNjhU.js";import"./useAnimationFrame-lWsQjhJJ.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-5DUlWmgW.js";import"./index-J3pbaz_4.js";import"./index-Bi3LR-Xh.js";import"./reason-parts-CDEVYBDw.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-iTkmfoEE.js";import"./with-selector-BWy4DM2b.js";import"./useValueAsRef-BWTBGuur.js";import"./FloatingRootStore-Cf9vtH4k.js";import"./useOpenChangeComplete-BKqPLO7I.js";import"./useTransitionStatus-DqNNCkYo.js";import"./useValueChanged-DlU8on5t.js";import"./store-C3pMpe-n.js";import"./useButton-Co16DyAs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-B1vqLJrY.js";import"./composite-DrRmP47D.js";import"./inertValue-P89GhFlI.js";import"./usePopupHandleStore-BwG6kJlt.js";import"./DialogRoot-CA-QcoCq.js";import"./x-3ak13Jp0.js";import"./createLucideIcon-CQ4B5uoQ.js";import"./popover-D7ByRi3k.js";import"./overlay-anchored-DlnT7-hf.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot-fVwPqY38.js";import"./useRender-CxPiDVZx.js";import"./TooltipProvider-ARYLNEwS.js";import"./safePolygon-CC8xAT_0.js";import"./useFocus-Du_ZjF7u.js";import"./FloatingPortalLite-BgnvlD7g.js";import"./usePositioner-6G-dieY4.js";import"./DirectionContext-DXRsYGcm.js";import"./PopoverPopup-B6xJp2D9.js";import"./useTriggerFocusGuards-WoOQZckD.js";import"./useTriggerSwitchTransition-DoF9q_ee.js";import"./useAnchoredPopupScrollLock-BHUrhFdD.js";import"./ToolbarRootContext-BLUO_OQW.js";import"./PreviewCardPopup-CxPaODGs.js";import"./use-group-length-GN6870Fp.js";import"./thumbs-up-A9w-9nR9.js";import"./ban-_rhHWhwB.js";import"./index-B8k91cqS.js";import"./Indicator-CaQgM_D3.js";import"./Button-BNZ5ugdf.js";import"./loader-circle-xu53VoxH.js";import"./index-BQtWxsvZ.js";import"./helpers-9n1qiuPs.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BYPXasv7.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-D2kC5JIm.js";import"./scale-DzXdxqN4.js";import"./flask-conical-CONaAtcf.js";import"./square-pen-BCCJLt1h.js";import"./index-DLivtUze.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
