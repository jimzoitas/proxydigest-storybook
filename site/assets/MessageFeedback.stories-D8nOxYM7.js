import{r as v,j as r}from"./iframe-CcA-K3iZ.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CMcoera0.js";import{B}from"./button-BDAQgPrv.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-J3rwhqfe.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-D8tljtYy.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-BXe4-Pm_.js";import"./dialog-B_a3ojm6.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-BafJ2hIb.js";import"./overlay-events-CaVJKoKN.js";import"./as-child-button-BHiZPlE7.js";import"./AlertDialogTrigger-C3bODCGI.js";import"./DialogTrigger-CQcIlMMF.js";import"./useIsoLayoutEffect-CF10qZhV.js";import"./useRenderElement-C62I_SIs.js";import"./useOpenInteractionType-kywdlNVF.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-BlCfipDM.js";import"./useOnMount-BGZOLqa5.js";import"./useAnimationFrame-kSzZBx6D.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-DPG_AU6i.js";import"./index-DuT9heG7.js";import"./index-DwlgoKe7.js";import"./reason-parts-4_3bomI6.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-ABNbIhGU.js";import"./with-selector-DFQIZxBE.js";import"./useValueAsRef-DMQ7HHg1.js";import"./FloatingRootStore-BmviFWkV.js";import"./useOpenChangeComplete-Cp-mhT9A.js";import"./useTransitionStatus-C0--u-VL.js";import"./useValueChanged-CKhFOs2Z.js";import"./store-BLMwkBbw.js";import"./useButton-DgcuMSl5.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-CFXOoR-P.js";import"./composite-DrRmP47D.js";import"./inertValue-pHSPJViV.js";import"./usePopupHandleStore-CgeD_fzA.js";import"./DialogRoot-0ijAXz0g.js";import"./x-ClnEvTxC.js";import"./createLucideIcon-BhiiPzRF.js";import"./popover-BYioyIkJ.js";import"./overlay-anchored-DzeqiAoM.js";import"./numeric-defaults-C4vUe1JI.js";import"./slot--cL8lele.js";import"./useRender-C4XCv22d.js";import"./TooltipProvider-BgCic9LL.js";import"./safePolygon-_fIl-01B.js";import"./useFocus-DUrt_qF8.js";import"./FloatingPortalLite-yMqxjbTP.js";import"./usePositioner-occ3hYkP.js";import"./DirectionContext-DTgzKQjn.js";import"./PopoverPopup-Dy31pMay.js";import"./useTriggerFocusGuards-X6mLSGWk.js";import"./useTriggerSwitchTransition-TcVolJxy.js";import"./useAnchoredPopupScrollLock-D1S9zRQS.js";import"./ToolbarRootContext-9kkviijy.js";import"./PreviewCardPopup-BaYoLMTk.js";import"./use-group-length-T9jMpd8o.js";import"./thumbs-up-L2nOJC8f.js";import"./ban-Bq73-xdc.js";import"./index-B8k91cqS.js";import"./Indicator--AiH2l5Y.js";import"./Button-DS6TAN8I.js";import"./loader-circle-BtjL0jSM.js";import"./index-BQtWxsvZ.js";import"./helpers-CSOcLzme.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-Dmy2pkno.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-C1e9MdeA.js";import"./scale-BS5_RmHo.js";import"./flask-conical-D_-RDK-g.js";import"./square-pen-DWpVcWMx.js";import"./index-D6f-rwQY.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
