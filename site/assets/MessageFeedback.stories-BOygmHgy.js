import{r as v,j as r}from"./iframe-BcOYpcWY.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DCVgAGTr.js";import{B}from"./button-BBdrJh9v.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-vZ-KIUhd.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-55xp-Zx8.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-I9EArd-0.js";import"./dialog-np0Qi3ER.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CYh-T1FY.js";import"./overlay-events-C1DNGaNS.js";import"./as-child-button-BwoufSKi.js";import"./AlertDialogTrigger-7yprcWNj.js";import"./DialogTrigger-DSmlZ6ea.js";import"./useIsoLayoutEffect-BZQ-c3vJ.js";import"./useRenderElement-DyMwniRW.js";import"./useOpenInteractionType-CB0BylrP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-8I7vJMK6.js";import"./useOnMount-DkTDPH5D.js";import"./useAnimationFrame-2IxUcZnP.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-Csl9-1MM.js";import"./index-BwTSj64y.js";import"./index-BWR1lI4J.js";import"./reason-parts-Dvg5ymzG.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-Bnar46uV.js";import"./with-selector-BZvk9BQk.js";import"./useValueAsRef-CP3rzHTb.js";import"./FloatingRootStore-Dd55KYar.js";import"./useOpenChangeComplete-CGuSsvzL.js";import"./useTransitionStatus-BWwT8Lu0.js";import"./useValueChanged-EyebiAzX.js";import"./store-CUQHF11P.js";import"./useButton-3Uf1TgzP.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DGXb0Vn4.js";import"./composite-DrRmP47D.js";import"./inertValue-CkLEgfZU.js";import"./usePopupHandleStore-B9fPA1iS.js";import"./DialogRoot-EcOJJceP.js";import"./x-Cvz84nDN.js";import"./createLucideIcon-oqhuIa7W.js";import"./popover-DDvp-aAV.js";import"./overlay-anchored-C_3KL4WT.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot-BAbJCgMN.js";import"./useRender-B_pNanPG.js";import"./TooltipProvider-C9aMKk2c.js";import"./safePolygon-ChhNc8au.js";import"./useFocus-BPCOkfeE.js";import"./FloatingPortalLite-Bn3bjLaF.js";import"./usePositioner-CabYmxpa.js";import"./DirectionContext-DZu-9df0.js";import"./PopoverPopup-BcZbu5_e.js";import"./useTriggerFocusGuards-BxoGgs-p.js";import"./useTriggerSwitchTransition-Dwo1C9-W.js";import"./useAnchoredPopupScrollLock-BNk1e07L.js";import"./ToolbarRootContext-CPqUn6qk.js";import"./PreviewCardPopup-QQ4ed6ak.js";import"./use-group-length-CtuMnqDx.js";import"./thumbs-up-BajmRmR4.js";import"./ban-DD_CXY_6.js";import"./index-B8k91cqS.js";import"./Indicator-BG0It8X8.js";import"./Button-DGZVPaVi.js";import"./loader-circle-BfifObJd.js";import"./index-BQtWxsvZ.js";import"./helpers-PBMLTm0b.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-B-p3cpCu.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-Zjv-1Q0k.js";import"./scale-DTf8pPQ3.js";import"./flask-conical-D-Q6PZ6e.js";import"./square-pen-ChHDbWn8.js";import"./index--vjpBGjd.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
