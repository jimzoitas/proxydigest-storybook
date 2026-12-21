import{j as e,r as m}from"./iframe-BljgErXe.js";import{A as v,a as B,b as C}from"./ai-composer-DkmTPswz.js";import{P as R,a as E,b as k}from"./prompt-input-DHN2WAhD.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-BkarIZMB.js";import"./preload-helper-PPVm8Dsz.js";import"./button-CABhkxux.js";import"./indicator-DH4EDUlB.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-B3TKnsrV.js";import"./useButton-cA-lhAxu.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-SDfA5RFh.js";import"./useRenderElement-Dn5xL1n0.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-DsTbQeFv.js";import"./createLucideIcon-_Y3dXDYw.js";import"./square-DWXtpIoF.js";import"./arrow-up-CbRyCMRi.js";import"./select-DgEO_ohD.js";/* empty css                    */import"./chevron-down-IwH_yOCk.js";import"./floating-BNEmHnI0.js";import"./check-CcMishvw.js";import"./icon-cOrJZm5n.js";import"./SelectSeparator-BUO0IBQB.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-CCPGFPlq.js";import"./reason-parts-Dh5QZP53.js";import"./FloatingRootStore-id1jxdQa.js";import"./useOpenChangeComplete-Colmwv6X.js";import"./index-B__5Tu47.js";import"./index-DY_SXQ3i.js";import"./useAnimationFrame-CfElf1XU.js";import"./useOnMount-MLAoHHzd.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CjnB_4Kj.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CzL6mb_P.js";import"./with-selector-CAEKayiU.js";import"./useTimeout-cNe1pqXy.js";import"./useTransitionStatus-cf5iI7CY.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-BIz0Uo1u.js";import"./useValueAsRef-CsMSaZDi.js";import"./useSetFieldFocused-CfvVk19F.js";import"./useBaseUiId-oDVhQ6R-.js";import"./getPseudoElementBounds-2xANQ2iO.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-CiGSsfEr.js";import"./useOpenInteractionType-ZBA3rOVr.js";import"./useTypeahead-BduPiFtx.js";import"./inertValue-Do5_Jgz2.js";import"./CompositeList-1VNKkXwE.js";import"./useCompositeListItem-F1j6LP_v.js";import"./usePositioner-Cjqalc8X.js";import"./DirectionContext-CN6Vp0XL.js";import"./useAnchoredPopupScrollLock-Cx9_Szh3.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-Dk-kOt5D.js";import"./composite-DrRmP47D.js";import"./CSPContext-Cf2GKXeI.js";import"./sparkles-Bo0AAmRv.js";import"./text-D-tTiW0j.js";import"./tooltip-CuZQcs2C.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-ChHIYx_k.js";import"./store-7SyPH1je.js";import"./safePolygon-BnzZEm0S.js";import"./useFocus-D-b6YweI.js";import"./usePopupHandleStore-nufftRks.js";import"./FloatingPortalLite-CGdpBU5y.js";import"./useRender-Bo6MnhBr.js";import"./paperclip-j6IcWB_C.js";import"./plus-DmVWxlYC.js";import"./book-open-hGDybiWG.js";import"./book-B1osad4h.js";import"./textarea-CtA5DFfE.js";import"./menu-parts-BGll7fcK.js";import"./chevron-right-yS5LM3tp.js";import"./circle-C1pz8AJ5.js";import"./MenuSubmenuTrigger-CHj5DmL5.js";import"./useTriggerSwitchTransition-BlJPVkUv.js";import"./getHighlightReason-BHJ75pWz.js";import"./Separator-B5ZKd6as.js";import"./input-Dy1RB11b.js";import"./Input-4UamKVAZ.js";import"./MenuList-ls0_JV-a.js";import"./CompositeItem-JCdbab6O.js";import"./useCompositeItem-tr3e6OW3.js";import"./useTriggerFocusGuards-C4IhRiFS.js";import"./filter-BpMoBuci.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-Cdrhqjyv.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
