import{r as v,j as r}from"./iframe-CdpVN9wH.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-DellEAu5.js";import{B}from"./button-DOB2hlTW.js";import{W as c,u as w,a as R,y as h,z as y,A as S,B as E}from"./store-BSVVk0To.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-DU4FVaFe.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-CYzduzWT.js";import"./dialog-FOS3-u6k.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-DVeaxmUe.js";import"./overlay-events-Ku8BozZk.js";import"./as-child-button-wm3voJ7D.js";import"./AlertDialogTrigger-DDDql9VW.js";import"./DialogTrigger-5bI4l79O.js";import"./useIsoLayoutEffect-BtsMIpbh.js";import"./useRenderElement-DBh3SJYf.js";import"./useOpenInteractionType-DUm0Ygqz.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-C1EDdKq2.js";import"./useOnMount-wFzcsaiJ.js";import"./useAnimationFrame-B1dn9ajy.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-CQ2Sutuq.js";import"./index-JkNnwkWU.js";import"./index-xvxIdIPZ.js";import"./reason-parts-DttQ9hEZ.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-uOuTYgPb.js";import"./with-selector-pwXqxR0h.js";import"./useValueAsRef-BSIW5xxb.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-Bu9MN2yG.js";import"./useOpenChangeComplete-Dte5zK-w.js";import"./useTransitionStatus-DHSE8NxT.js";import"./useValueChanged-Cz6Ylfos.js";import"./store-Cr95grbr.js";import"./useButton-Z0J-omoZ.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-C5fFcxg3.js";import"./composite-DrRmP47D.js";import"./inertValue-DnvTc3gj.js";import"./usePopupHandleStore-DYxiH2o4.js";import"./DialogRoot-_nLTt1f_.js";import"./x-BhcWQb1K.js";import"./createLucideIcon-Bx4kiNr9.js";import"./popover-D3D-3e4n.js";import"./overlay-anchored-rfsaiIe4.js";import"./numeric-defaults-CEb0hA8-.js";import"./slot-BR2Y4127.js";import"./useRender-D9vzExTY.js";import"./TooltipProvider-CPnZ5CCh.js";import"./safePolygon-DWwbCXne.js";import"./useFocus-NaxlxxIK.js";import"./FloatingPortalLite-LNUAdHXG.js";import"./usePositioner-w21v98PR.js";import"./DirectionContext-HpO7snNv.js";import"./PopoverPopup-CgrF81to.js";import"./useTriggerFocusGuards-BNuFX2M0.js";import"./useTriggerSwitchTransition-D_ljWNSg.js";import"./useAnchoredPopupScrollLock-OzKVSOcJ.js";import"./ToolbarRootContext-kEBoZwxY.js";import"./PreviewCardPopup-Drj3UAmw.js";import"./use-group-length-RyObVpr4.js";import"./thumbs-up-CrT9bjWG.js";import"./ban-BrohHdy_.js";import"./index-B8k91cqS.js";import"./Indicator-CpHSJyVh.js";import"./Button-BQz2HcXR.js";import"./loader-circle-CDW2E3ma.js";import"./index-BQtWxsvZ.js";import"./helpers-CloFrfS9.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-BQ08AgsI.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DTQnkvmb.js";import"./scale-CYn5p6A0.js";import"./flask-conical-D2KYe76s.js";import"./square-pen-BBYwtz0H.js";import"./index-DnpDdL7T.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-BXH8ZiiK.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
