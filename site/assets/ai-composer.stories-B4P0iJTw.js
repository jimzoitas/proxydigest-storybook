import{j as e,r as m}from"./iframe-CZds3Nmi.js";import{A as v,a as B,b as C}from"./ai-composer-CDJDoZ5s.js";import{P as R,a as E,b as k}from"./prompt-input-DJVeHmTF.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-DPo9wf43.js";import"./preload-helper-PPVm8Dsz.js";import"./button-DRF2wvVk.js";import"./indicator-Dnb5YUUf.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-nVJadSL1.js";import"./useButton-y_CIMUVP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BhTIgTBg.js";import"./useRenderElement-Jiz1Mf5I.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-3pCKUEvs.js";import"./createLucideIcon-CVhTqvCJ.js";import"./square-Bx0VLcDn.js";import"./arrow-up-iLaF26qX.js";import"./select-wP6lQ7u7.js";/* empty css                    */import"./chevron-down-CViTozuN.js";import"./floating-BNEmHnI0.js";import"./check-rb3aQ8fh.js";import"./icon-BrTOvtye.js";import"./SelectSeparator-DDXuUors.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-Dy88WwXV.js";import"./reason-parts-BFZUuxTB.js";import"./FloatingRootStore-Coc4uIp-.js";import"./useOpenChangeComplete-mJ9JcUhe.js";import"./index-Yx03HwZS.js";import"./index-7gctNrpS.js";import"./useAnimationFrame-C_qjIHVs.js";import"./useOnMount-CbgvP3Rv.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BVywXH8U.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BbsqaKwS.js";import"./with-selector-DTTVwsTJ.js";import"./useTimeout-CLF3jNTG.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-BQz3z_De.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DV7XlJyX.js";import"./useValueAsRef-DzSGV2oH.js";import"./useLabelableId-BlNuCMBL.js";import"./useBaseUiId-ZC-g1mXn.js";import"./getPseudoElementBounds-BteHYa_q.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Bvi2gPdp.js";import"./useOpenInteractionType-2BepROVC.js";import"./useTypeahead-DUeuViup.js";import"./inertValue-BHuO2a7w.js";import"./CompositeList-DRBvFZvJ.js";import"./useCompositeListItem-Dj_0uO-x.js";import"./usePositioner-DnyrscyJ.js";import"./DirectionContext-DQuLeaxx.js";import"./useAnchoredPopupScrollLock-B3AXuoSD.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-C761ChHx.js";import"./composite-DrRmP47D.js";import"./CSPContext-BkIF-cUw.js";import"./sparkles-DV-dCsin.js";import"./text-C0fT5oDE.js";import"./useRender-DtLzkPl8.js";import"./plus-ZKMQ01gw.js";import"./book-open-D-9Lnzqa.js";import"./book-wblq0AN0.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-BQjzC_Q4.js";import"./TooltipProvider-B-pXZmnD.js";import"./store-icwAWSKJ.js";import"./safePolygon-Bi-XJJUp.js";import"./useFocus-Dg05HE8u.js";import"./usePopupHandleStore-CLtmOETF.js";import"./FloatingPortalLite-Z4J61CRh.js";import"./textarea-ezBxNVyQ.js";import"./menu-parts-CdYXuEIz.js";import"./chevron-right-DO_TKwxx.js";import"./circle-BZW8JOpk.js";import"./MenuSubmenuTrigger-CB_d3niX.js";import"./useTriggerSwitchTransition-CDIF7Z9J.js";import"./getHighlightReason-B7zaC92z.js";import"./Separator-B_A8LOs7.js";import"./input-CoZuuTfw.js";import"./Input-SUcxm2EO.js";import"./MenuList-CZZxRNHZ.js";import"./CompositeItem-34UDzA59.js";import"./useCompositeItem-CIynQEw3.js";import"./useTriggerFocusGuards-CuSGCOr2.js";import"./filter-5RrbnUSC.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BOdNA0iN.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    isSubmitting: true,
    fill: "gradient"
  }
}`,...u.parameters?.docs?.source}}};g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    isPending: true
  }
}`,...g.parameters?.docs?.source}}};b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  render: () => <HomeControlsExample />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    const overlays = within(canvasElement.ownerDocument.body);
    const message = canvas.getByRole("textbox", {
      name: "Message"
    });
    const send = canvas.getByRole("button", {
      name: labels.send
    });
    await expect(send).toBeDisabled();
    await userEvent.type(message, "Draft a recipe");
    await expect(send).toBeEnabled();
    // Portable stories run without a rendered stylesheet in jsdom.
    if (canvasElement.ownerDocument.fonts) {
      await expect(getComputedStyle(send).backgroundImage).toContain("linear-gradient(");
    }
    await userEvent.click(canvas.getByRole("button", {
      name: "Attach files"
    }));
    await expect(await overlays.findByRole("menuitem", {
      name: "Upload a file"
    })).toBeVisible();
    await userEvent.keyboard("{Escape}");
    const select = canvas.getByRole("combobox", {
      name: "Select an agent"
    });
    await userEvent.click(select);
    await userEvent.click(await overlays.findByRole("option", {
      name: "Regulatory"
    }));
    await expect(select).toHaveTextContent("Regulatory");
    await expect(message).toHaveValue("Draft a recipe");
    await userEvent.click(send);
    const stop = await canvas.findByRole("button", {
      name: labels.stop
    });
    await expect(message).toHaveValue("");
    await userEvent.click(stop);
    await expect(canvas.getByRole("button", {
      name: labels.send
    })).toBeDisabled();
  }
}`,...b.parameters?.docs?.source}}};const Bt=["Playground","Waiting","Generating","HomeControls"];export{g as Generating,b as HomeControls,d as Playground,u as Waiting,Bt as __namedExportsOrder,ht as default};
