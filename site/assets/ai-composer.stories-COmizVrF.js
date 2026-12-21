import{j as e,r as m}from"./iframe-yIhSlcuK.js";import{A as v,a as B,b as C}from"./ai-composer-Bl-YPVnL.js";import{P as R,a as E,b as k}from"./prompt-input-BNzi0Uis.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-LrTl9hHx.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CiarX0FZ.js";import"./indicator-BxvzOPmm.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-CZl-10NI.js";import"./useButton-Ck2ohobw.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-rHwyMDpf.js";import"./useRenderElement-CwkcOV9B.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-BWutFZaI.js";import"./createLucideIcon-BSpqh-gR.js";import"./square-DDzRvMKn.js";import"./arrow-up-DwUw6EhD.js";import"./select-BnDLnRmW.js";/* empty css                    */import"./chevron-down-Cu-qpiPF.js";import"./floating-BNEmHnI0.js";import"./check-Cgw-vWVs.js";import"./icon-WyGozhUR.js";import"./SelectSeparator-2D_IvCyg.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CF8eJmBL.js";import"./reason-parts-DAprvRA2.js";import"./FloatingRootStore-BmDN3wso.js";import"./useOpenChangeComplete-CLJ5plyY.js";import"./index-Y4p19Vab.js";import"./index-kToMZJJs.js";import"./useAnimationFrame-CEkCk-7y.js";import"./useOnMount-CvC6ii5B.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CRwvXT9T.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BlmNARWe.js";import"./with-selector-CXWnBSGX.js";import"./useTimeout-Cdiq6E_6.js";import"./useTransitionStatus-BVi0KJTv.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-a4vqhXKm.js";import"./useValueAsRef-Dkuvnyzj.js";import"./useSetFieldFocused-CAmqon_B.js";import"./useBaseUiId-B2lTwNQi.js";import"./getPseudoElementBounds-fm_Mew_w.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-Cmz4QnJD.js";import"./useOpenInteractionType-V-VQBu4L.js";import"./useTypeahead-CsJ52X2L.js";import"./inertValue-B_30nRaM.js";import"./CompositeList-COJM1TcW.js";import"./useCompositeListItem-D0ti9iuv.js";import"./usePositioner-DgyNskIs.js";import"./DirectionContext-z7_rgODM.js";import"./useAnchoredPopupScrollLock-CcpCJg3_.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-CnruQnP1.js";import"./composite-DrRmP47D.js";import"./CSPContext-BolVMNpb.js";import"./sparkles-VROuCfy9.js";import"./text-B3qHW2Ut.js";import"./tooltip-BV_uuyTm.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CAxVy5mJ.js";import"./store-D1KvaNz_.js";import"./safePolygon-49aIUWdK.js";import"./useFocus-B2t-AtsC.js";import"./usePopupHandleStore-1nKDLnOk.js";import"./FloatingPortalLite-DOHmDiMn.js";import"./useRender-jEz2EVWM.js";import"./paperclip-BRf7aabZ.js";import"./plus-CEdt-_r6.js";import"./book-open-BaEvneea.js";import"./book-Cfzf9zW5.js";import"./textarea-SpQZJEsr.js";import"./menu-parts-CghVdkYq.js";import"./chevron-right-CbqmN7ef.js";import"./circle-c6KaYuSj.js";import"./MenuSubmenuTrigger-CxGI6MCc.js";import"./useTriggerSwitchTransition-DnDLiSlN.js";import"./getHighlightReason-CTU1jT8_.js";import"./Separator-4IqSV7pT.js";import"./input-Ca33M-46.js";import"./Input-Bvv8gGtv.js";import"./MenuList-DYGfHwIv.js";import"./CompositeItem-Cj1HD-gM.js";import"./useCompositeItem-DcO4iusV.js";import"./useTriggerFocusGuards-DGNR-lPn.js";import"./filter-Dxl7FdMw.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-BhxbfPxB.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
