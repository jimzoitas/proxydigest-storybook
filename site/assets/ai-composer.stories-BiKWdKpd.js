import{j as e,r as m}from"./iframe-DQPk_lkD.js";import{A as v,a as B,b as C}from"./ai-composer-CyDwk6CN.js";import{P as R,a as E,b as k}from"./prompt-input-dpmHNAK1.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-5dzUcgYl.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BVZcEXh2.js";import"./indicator-CJf9smYC.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-sr6J85jT.js";import"./useButton-DNfRZ6wq.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DIDAU7Ts.js";import"./useRenderElement-LA8Pw3Xs.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CvPw6crc.js";import"./createLucideIcon-DXBZklMx.js";import"./square-CKw2KYGx.js";import"./arrow-up-VC1R-OaW.js";import"./select-Dhmst_XL.js";/* empty css                    */import"./chevron-down-C6d-ws9T.js";import"./floating-BNEmHnI0.js";import"./check-DL85SzBw.js";import"./icon-sEPJYFlh.js";import"./SelectSeparator-qJEeoZaY.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-BAa-1bPb.js";import"./reason-parts-t_QCZGwm.js";import"./FloatingRootStore-CYlvn4sa.js";import"./useOpenChangeComplete-DwmugKcd.js";import"./index-cy-sKjrC.js";import"./index-4pwmwFHr.js";import"./useAnimationFrame-3xBXWaCo.js";import"./useOnMount-BQCHLa71.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-BgyXzVt2.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-D1FLO4I3.js";import"./with-selector-DeDTDx8c.js";import"./useTimeout-D6J2Kv-f.js";import"./useTransitionStatus-BOa8gnbI.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-DY8OgXOx.js";import"./useValueAsRef-CNGOocKC.js";import"./useSetFieldFocused-CeH2DQiS.js";import"./useBaseUiId-CVbxfn8b.js";import"./getPseudoElementBounds-C-DZZDK_.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-yKvcCFmo.js";import"./useOpenInteractionType-YJ4Bdqcj.js";import"./useTypeahead-BGuVligr.js";import"./inertValue-BnkV9ata.js";import"./CompositeList-wzd7QQPg.js";import"./useCompositeListItem-DQz6fzwh.js";import"./usePositioner-5gk6vIUB.js";import"./DirectionContext-DcQ9o1pB.js";import"./useAnchoredPopupScrollLock-C5EqKB60.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-DzQ0tNVe.js";import"./composite-DrRmP47D.js";import"./CSPContext-CjPu6yrs.js";import"./sparkles-DXPDKZf-.js";import"./text-DbPj75o_.js";import"./tooltip-CbqwixK2.js";import"./tokens-BZQlh9Nq.js";import"./TooltipProvider-XMekdRk-.js";import"./store-C0S67cU4.js";import"./safePolygon-C1pcy4JA.js";import"./useFocus-Bk5_4iTl.js";import"./usePopupHandleStore-Y1AQbBU3.js";import"./FloatingPortalLite-CP_leSSQ.js";import"./useRender-BB06x5SA.js";import"./paperclip-BewZUTsw.js";import"./plus-CcLHBKfI.js";import"./book-open-DwAyhqzY.js";import"./book-BW4o0EzM.js";import"./textarea-BfeKn0RL.js";import"./menu-parts-DdIVpjvf.js";import"./chevron-right-VfIrt8Cc.js";import"./circle-CXvkAYWD.js";import"./MenuSubmenuTrigger-C0I3WD5A.js";import"./useTriggerSwitchTransition-C5jR4iK-.js";import"./getHighlightReason-D1ahMnKq.js";import"./Separator-CI1dkmJG.js";import"./input-8kTiahpQ.js";import"./Input-C0ORnEZ6.js";import"./MenuList-BBtoXaRC.js";import"./CompositeItem-CZATdcEJ.js";import"./useCompositeItem-D5zM_XtF.js";import"./useTriggerFocusGuards-Bu7OX8Ns.js";import"./filter-D5rHlZzj.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-Db72lwMa.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
