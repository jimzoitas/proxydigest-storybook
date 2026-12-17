import{j as e,r as m}from"./iframe-DmT36txJ.js";import{A as v,a as B,b as C}from"./ai-composer--6IyveML.js";import{P as R,a as E,b as k}from"./prompt-input-DiBOYZPj.js";import{D,a as A,b as j,e as I}from"./dropdown-menu-CVP7lvFm.js";import"./preload-helper-PPVm8Dsz.js";import"./button-KuPgZGCy.js";import"./indicator-DWEVMbVC.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-BDPN9hXo.js";import"./useButton-OYxZZYKg.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DcF_A7ta.js";import"./useRenderElement-BGiW4-44.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-RiBd7hxc.js";import"./createLucideIcon-DA1k4Mg_.js";import"./square-BcJvnBmO.js";import"./arrow-up-CpN3wC2p.js";import"./select-BRGVCyOG.js";/* empty css                    */import"./chevron-down-BsG-CQJ5.js";import"./floating-BNEmHnI0.js";import"./check-D2JdcczT.js";import"./icon-D3E4nsVO.js";import"./SelectSeparator-DRB5wUVx.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-780eO_Fb.js";import"./reason-parts-CGY_89vY.js";import"./FloatingRootStore-CMivMYh8.js";import"./useOpenChangeComplete-BvGKX_5K.js";import"./index-huqZoExd.js";import"./index-BIJPiZvI.js";import"./useAnimationFrame-DOulkLTq.js";import"./useOnMount-DBiDATVR.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-CPCBxJd-.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-B9xXMgxR.js";import"./with-selector-1yfeg8BW.js";import"./useTimeout-CXWTuvPf.js";import"./useTransitionStatus-Iuyue52Q.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DPIVdf48.js";import"./useValueAsRef-Bok1gy6o.js";import"./useSetFieldFocused-DrlMH-Qp.js";import"./useBaseUiId-324eSIC4.js";import"./getPseudoElementBounds-FvpW2Fxc.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BN4fhzSF.js";import"./useOpenInteractionType-CpYV-QlR.js";import"./useTypeahead-DDoEsNQP.js";import"./inertValue-Cr0cyC5x.js";import"./CompositeList-C56VBb3E.js";import"./useCompositeListItem-DHfh1JjY.js";import"./usePositioner-DkU-izN-.js";import"./DirectionContext-afgOTGW3.js";import"./useAnchoredPopupScrollLock-BJOsa20z.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-9eBfkB_I.js";import"./composite-DrRmP47D.js";import"./CSPContext-0RfG7S_L.js";import"./sparkles-CMh4zOBE.js";import"./text-DPYid8z8.js";import"./tooltip-C2Yh0EJr.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-CYTMbzg5.js";import"./store-Do1g5fNY.js";import"./safePolygon-fVj44IuO.js";import"./useFocus-Doa_EjkO.js";import"./usePopupHandleStore-zxS4B6pg.js";import"./FloatingPortalLite-Cr1TxAOE.js";import"./useRender-DWoQ0tpy.js";import"./paperclip-X66Xos3K.js";import"./plus-5zkyNTuG.js";import"./book-open-Cmb0MDhg.js";import"./book-BH9EiufZ.js";import"./textarea-Cba-VR4-.js";import"./menu-parts-0mik4w4N.js";import"./chevron-right-CXaAljpB.js";import"./circle-galo6y6R.js";import"./MenuSubmenuTrigger-D82mFB3V.js";import"./useTriggerSwitchTransition-B755CPyM.js";import"./getHighlightReason-TdTPzQMg.js";import"./Separator-BD7SjU8i.js";import"./input-eHBI33oJ.js";import"./Input-CEluKNKz.js";import"./MenuList-hDk9qXox.js";import"./CompositeItem-DyUNucm2.js";import"./useCompositeItem-DhhYPTYa.js";import"./useTriggerFocusGuards-ChCpw7Nj.js";import"./filter-D5h0d3lD.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-CLdBh5Tc.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
