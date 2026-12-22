import{r as v,j as r}from"./iframe-RWLuQ0a3.js";/* empty css                      */import{g as f,M as k}from"./MessageFeedback-CBTp9EdJ.js";import{B}from"./button-yjvSfZnA.js";import{W as c,u as w,a as R,z as h,A as y,B as S,C as E}from"./store-DXosKWVx.js";import"./preload-helper-PPVm8Dsz.js";import"./composed-trigger-BKNmjlhZ.js";import"./cn-a2cGjBH1.js";import"./clsx-B-dksMZM.js";import"./composed-surface-DpoQmDPO.js";import"./dialog-BTvxW_FL.js";/* empty css                            *//* empty css                 */import"./overlay-dialog-CgZWHQJ6.js";import"./overlay-events-BIbcdnra.js";import"./as-child-button-CvWMKnQU.js";import"./AlertDialogTrigger-NFU_X9eY.js";import"./DialogTrigger-YCqQrGnH.js";import"./useIsoLayoutEffect-CyikaVzG.js";import"./useRenderElement-D4yMunA_.js";import"./useOpenInteractionType-C6udeged.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./addEventListener-C7Nm7Zds.js";import"./element-Dy7Qetp6.js";import"./constants-BPAOrX0T.js";import"./useTimeout-C7OGoksD.js";import"./useOnMount-4UcIsMnh.js";import"./useAnimationFrame-GGA6eLII.js";import"./composite-BC1XFNjJ.js";import"./ReactStore-CySpTapN.js";import"./index-DCoMgvT_.js";import"./index-2-WZalbS.js";import"./reason-parts-zY6kwNI0.js";import"./visuallyHidden-BsIGJQ4u.js";import"./index-D3YI_77A.js";import"./with-selector-UKznGIJp.js";import"./useValueAsRef-CIn9AVQq.js";import"./FloatingRootStore-WWJMNVBy.js";import"./useOpenChangeComplete-BZc_Q-hf.js";import"./useTransitionStatus-BXeJyxnv.js";import"./useValueChanged-BEz-nwWe.js";import"./store-C-9ZqDRu.js";import"./useButton-BS8EdsUW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./useBaseUiId-DaUpx7IG.js";import"./composite-DrRmP47D.js";import"./inertValue-Bkgh00qA.js";import"./usePopupHandleStore-Cjpfynhp.js";import"./DialogRoot-ByOel4AJ.js";import"./x-DNN7cdsT.js";import"./createLucideIcon-D8Rx1YoL.js";import"./popover-BqyFIaLU.js";import"./overlay-anchored-DXuAvzT7.js";import"./numeric-defaults-sbxQajHi.js";import"./slot-BtbxlknV.js";import"./useRender-D5bMo02X.js";import"./TooltipProvider-D6yFP6_I.js";import"./safePolygon-BUmBwIyO.js";import"./useFocus-KudqZVOb.js";import"./FloatingPortalLite-De2rWjGr.js";import"./usePositioner-DybfV0wY.js";import"./DirectionContext-DMf1X8QK.js";import"./PopoverPopup-VeFtKVor.js";import"./useTriggerFocusGuards-DTmVUTsO.js";import"./useTriggerSwitchTransition-D4IpNOaf.js";import"./useAnchoredPopupScrollLock-3-UMa2mi.js";import"./ToolbarRootContext-DTU8s9Bl.js";import"./PreviewCardPopup-0W2J7HkK.js";import"./use-group-length-BgS8fp5M.js";import"./thumbs-up-CRC7akfU.js";import"./ban-BtGzHu2B.js";import"./index-B8k91cqS.js";import"./Indicator-CssCvVrp.js";import"./Button-7UiIeN4Q.js";import"./loader-circle-CX5ixyGz.js";import"./index-BQtWxsvZ.js";import"./helpers-_J4j1_gT.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BvqQ1jaM.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-IYJrr7Mu.js";import"./scale-FCK4r7br.js";import"./flask-conical-B4ccNAH1.js";import"./square-pen-CJ2tUI2f.js";import"./index-fty8S4Jj.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";const{expect:n,userEvent:g,within:b}=__STORYBOOK_MODULE_TEST__;function P({scope:a,selected:e,pending:t}){const o=v.useId(),i=w(),x=R(h(o));return v.useEffect(()=>(i(y(o)),e!=="none"&&i(S({id:"fixture-feedback",interactionId:o,userId:"local-user",feedbackType:e,textFeedback:f(a,e)[0].label,createdAt:"2026-01-01T00:00:00Z",updatedAt:"2026-01-01T00:00:00Z"})),i(E({interactionId:o,loading:t})),()=>{i(y(o))}),[i,o,a,e,t]),r.jsxs("div",{className:"pf-story-contained-grid",children:[r.jsxs("div",{className:"pf-story-actions",children:[r.jsx(k,{interactionId:o,feedbackType:"positive",scope:a}),r.jsx(k,{interactionId:o,feedbackType:"negative",scope:a})]}),r.jsx("output",{"aria-label":"Feedback request state",children:x?"Local Redux action pending; no backend request":"Ready to request feedback"}),r.jsx(B,{variant:"outline",onClick:()=>i(y(o)),children:"Clear local feedback"})]})}const pt={title:"Patterns/ProxyAI/Response Feedback",id:"patterns-ai-response-feedback",component:P,tags:["autodocs"],args:{scope:c.enum.recipe_formulation_advisor,selected:"none",pending:!1},argTypes:{scope:{control:"select",options:[c.enum.recipe_formulation_advisor,c.enum.regulatory_agent,c.enum.ideas_generation_agent]},selected:{control:"inline-radio",options:["none","positive","negative"]},pending:{control:"boolean"}},parameters:{docs:{description:{component:"Actual MessageFeedback API: interactionId, feedbackType (positive/negative), scope. The component reads scoped feedback/loading from Redux, uses real translated reason options, and dispatches submit/update/delete actions. Clicking an active thumb requests deletion. A selected reason is preserved with its trailing selection treatment. This fixture uses the real reducers with isolated IDs, but Storybook has no saga middleware: selecting a reason intentionally reaches a pending state. Clear resets it locally. selected and pending are fixture seed controls, not component props. Persistence, request errors and server acknowledgement are not verified here."}}}},p={play:async({canvasElement:a,args:e})=>{const t=b(a);await g.click(t.getByRole("button",{name:"Positive feedback"})),await g.click(b(document.body).getByRole("button",{name:f(e.scope,"positive")[0].label})),await n(t.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending"),await n(t.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await g.click(t.getByRole("button",{name:"Clear local feedback"})),await n(t.getByRole("button",{name:"Positive feedback"})).toBeEnabled()}},m={args:{selected:"positive"},play:async({canvasElement:a})=>{const e=b(a),t=e.getByRole("button",{name:"Positive feedback"});await n(t).toHaveAttribute("aria-pressed","true"),await g.click(t),await n(e.getByLabelText("Feedback request state")).toHaveTextContent("Local Redux action pending")}},d={args:{selected:"negative"}},l={args:{pending:!0},play:async({canvasElement:a})=>{const e=b(a);await n(e.getByRole("button",{name:"Positive feedback"})).toBeDisabled(),await n(e.getByRole("button",{name:"Negative feedback"})).toBeDisabled()}},u={args:{scope:c.enum.regulatory_agent}},s={args:{selected:"positive"}};p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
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
