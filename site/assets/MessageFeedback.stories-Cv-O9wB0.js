import{r as v,j as r}from"./iframe-C8-gJaEX.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-axiqWNPu.js";import{B}from"./button-P4nUxHTP.js";import{W as c,u as w,a as R,A as h,B as y,C as S,D as E}from"./store-W9vrK4Fb.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-aNu6MAP8.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-BPw0l7do.js";import"./dialog-DtWI299X.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CodH2tOF.js";import"./overlay-events-BlPyVoTv.js";import"./as-child-button-4wSTbuLs.js";import"./AlertDialogTrigger-Dm7UJxL3.js";import"./DialogTrigger-wyOy48l9.js";import"./useIsoLayoutEffect-DfSILjYj.js";import"./useRenderElement-B1a987xY.js";import"./useOpenInteractionType-CnZhw9cq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./owner-CvMgaIeV.js";import"./useTimeout-x_5MXzUm.js";import"./useOnMount-DbkGkVlj.js";import"./useAnimationFrame-C91Kt0Oq.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./ReactStore-DVQ3BbnG.js";import"./index-CY1VfF92.js";import"./index-DWnbFTBu.js";import"./reason-parts-DGgv2k_x.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-IZJcfvwc.js";import"./with-selector-BSTh95Tu.js";import"./useValueAsRef-Br9c4tah.js";import"./element-BwB3TpQJ.js";import"./FloatingRootStore-BcWtts7K.js";import"./useOpenChangeComplete-BYy_H8Dt.js";import"./useTransitionStatus-igc8mYTs.js";import"./useValueChanged-C8rstfQA.js";import"./store-DnEWBaYv.js";import"./useButton-B-Jk93wF.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DoaJYOxc.js";import"./composite-DrRmP47D.js";import"./inertValue-CKBTbzpn.js";import"./usePopupHandleStore-COrpx1j8.js";import"./DialogRoot-B7Fuo1GG.js";import"./x-CYfA23tJ.js";import"./createLucideIcon-8jEwiKCC.js";import"./popover-yRHIzO1c.js";import"./overlay-anchored-DD8oGP7V.js";import"./numeric-defaults-Cin2B-GS.js";import"./slot-G-Gwi5RP.js";import"./useRender-DjXjySLk.js";import"./TooltipProvider-C5IA-PWR.js";import"./safePolygon-f_1AMAds.js";import"./useFocus-KjNvwvxi.js";import"./FloatingPortalLite-BZZ3WTem.js";import"./usePositioner-CDN0LUUI.js";import"./DirectionContext-BNuQJnqc.js";import"./PopoverPopup-DeC5YzAm.js";import"./useTriggerFocusGuards-LmcNM_Eb.js";import"./useTriggerSwitchTransition-D3EsQ8mU.js";import"./useAnchoredPopupScrollLock-zxijG4XG.js";import"./ToolbarRootContext-DQ-76esz.js";import"./PreviewCardPopup-9gzQCIV2.js";import"./use-group-length-CQ6LVuU9.js";import"./thumbs-up-CatAYPlW.js";import"./ban-CjBtdPZm.js";import"./index-B8k91cqS.js";import"./Indicator-C8VcmaCg.js";import"./Button-DTfcq8G5.js";import"./loader-circle-BSh8P0KM.js";import"./index-BQtWxsvZ.js";import"./helpers-PfPGip62.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-C_6reTU6.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CRcJS5v9.js";import"./scale-DGz-gPUV.js";import"./flask-conical-UnSgJreA.js";import"./square-pen-DW20mhUg.js";import"./index-BWXYf-ra.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:o,selected:e,pending:t}){const a=v.useId(),i=w(),x=R(h(a));return v.useEffect(()=>(i(y(a)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:a,userId:"local-user",feedbackType:e,textFeedback:f(o,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:a,loading:t})),()=>{i(y(a))}),[i,a,o,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:a,feedbackType:"positive",scope:o}),r.jsx(k,{interactionId:a,feedbackType:"negative",scope:o})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(a)),children:"Clear local feedback"})]})}const mt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:o,args:e})=>{const t=b(o);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:o})=>{const e=b(o),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:o})=>{const e=b(o);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
