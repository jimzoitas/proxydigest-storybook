import{r as v,j as r}from"./iframe-jv1RVk8K.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-BVAaHTjE.js";import{B}from"./button-BoHQvrcg.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-DZYbYvxM.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-CW9exEzl.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-zGJ4VR9I.js";import"./dialog-DLpj-WDe.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BnbkOh66.js";import"./overlay-events-BeEA6Z_6.js";import"./as-child-button-B2j4vBTU.js";import"./AlertDialogTrigger-guvyI5Ss.js";import"./DialogTrigger-dXrKgTj_.js";import"./useIsoLayoutEffect-Cazu_NCG.js";import"./useRenderElement-DVMNZezY.js";import"./useOpenInteractionType-BZEHztFK.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-Bymt7yvz.js";import"./useOnMount-DjQ6ytR7.js";import"./useAnimationFrame-B5nNrgfE.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-ByQkorxl.js";import"./index-DG1BBOdK.js";import"./index-Cnpv8x0v.js";import"./reason-parts-gfPtZQHB.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-KgqoZp0S.js";import"./with-selector-C76Ia1_3.js";import"./useValueAsRef-CviKAiOV.js";import"./FloatingRootStore-C5CzSI4B.js";import"./useOpenChangeComplete-CFXWJB2c.js";import"./useTransitionStatus-D1cWgm0N.js";import"./useValueChanged-B7EjYNKX.js";import"./store-BLT_I0fS.js";import"./useButton-BTNRpA-9.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CqqwLf6j.js";import"./composite-DrRmP47D.js";import"./inertValue-Bs6y77Op.js";import"./usePopupHandleStore-lVGm9yZ5.js";import"./DialogRoot-CnVGqPGj.js";import"./x-D2GgdgO2.js";import"./createLucideIcon-SHkVSDFP.js";import"./popover-B0hAJvbG.js";import"./overlay-anchored-BPuyjdFC.js";import"./numeric-defaults-DSEJjs7i.js";import"./slot-CIs6jXcg.js";import"./useRender-C0cG7R_9.js";import"./TooltipProvider-BhbiXCNk.js";import"./safePolygon-DJ2vt9Sh.js";import"./useFocus-xMVWv-4d.js";import"./FloatingPortalLite-BZ_Go5Fm.js";import"./usePositioner-CeAlwALz.js";import"./DirectionContext-CJ8f5_-p.js";import"./PopoverPopup-CXf3ab4z.js";import"./useTriggerFocusGuards-BtxW71lH.js";import"./useTriggerSwitchTransition-Cj2VUIbn.js";import"./useAnchoredPopupScrollLock-CV6Wp38e.js";import"./ToolbarRootContext-g9EfOMnT.js";import"./PreviewCardPopup-BRHRk71K.js";import"./use-group-length-CmggOzYl.js";import"./thumbs-up-ChRvvOgW.js";import"./ban-Bl7P2LTD.js";import"./index-B8k91cqS.js";import"./Indicator-_a-CocVw.js";import"./Button-DsHkbG0m.js";import"./loader-circle-TNogmc9r.js";import"./index-BQtWxsvZ.js";import"./helpers-h6jGZMI9.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-D-3pE4LG.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BFQnbQZM.js";import"./scale-B6zGaTk2.js";import"./flask-conical-BhQbfNEs.js";import"./square-pen-D81eomm8.js";import"./index-BHg6W741.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
