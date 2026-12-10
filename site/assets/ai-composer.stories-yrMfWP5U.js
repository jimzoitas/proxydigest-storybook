import{j as e,r as m}from"./iframe-BHTM7ICb.js";import{A as v,a as B,b as C}from"./ai-composer-BXZIO3ZM.js";import{P as R,a as E,b as k}from"./prompt-input-BtpZWezR.js";import{D,a as A,b as j,c as I}from"./dropdown-menu-LXDFEhov.js";import"./preload-helper-PPVm8Dsz.js";import"./button-BGBWeV10.js";import"./indicator-D-FILi-d.js";import"./cn-M6QGW1UD.js";import"./clsx-B-dksMZM.js";import"./Button-DhaVe3Pc.js";import"./useButton-DE3X1SSh.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DWYTXfjy.js";import"./useRenderElement-DAc_evNv.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Dr6-wuvG.js";import"./createLucideIcon-Dyjsqi2X.js";import"./square-Com9ktHT.js";import"./arrow-up-CEFnDrK1.js";import"./select-CbHis78K.js";/* empty css                    */import"./chevron-down-C7VR9GVJ.js";import"./floating-BNEmHnI0.js";import"./check-L2wSXasQ.js";import"./icon-Ck4StSl1.js";import"./SelectSeparator-0JvMbyJD.js";import"./visuallyHidden-BsIGJQ4u.js";import"./ListboxSeparator-B2zi3rOD.js";import"./reason-parts-rs4Ho6Q4.js";import"./FloatingRootStore-BZS18lq2.js";import"./useOpenChangeComplete-BakFGN74.js";import"./index-c-KpwwTE.js";import"./index-BHnBPLL_.js";import"./useAnimationFrame-BWFXTg9O.js";import"./useOnMount-D8dnaa7J.js";import"./addEventListener-C7Nm7Zds.js";import"./ReactStore-j6EUT8N4.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BNECF3LD.js";import"./with-selector-B-uzoqSb.js";import"./useTimeout-DTNTl38g.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-gFK3WbZy.js";import"./resolveAriaLabelledBy-B8PWyL6j.js";import"./isElementDisabled-CwHw_lZC.js";import"./useControlled-dj2KPXxi.js";import"./useValueAsRef-CRQZ4rPz.js";import"./useLabelableId-Ca7bOvqa.js";import"./useBaseUiId-DWTfcxuz.js";import"./getPseudoElementBounds-BGRzW9gH.js";import"./serializeValue-B8e3iXO-.js";import"./useValueChanged-BumPvHZR.js";import"./useOpenInteractionType-BE8N5s9f.js";import"./useTypeahead-CiKsBydQ.js";import"./inertValue-1sdK9tIp.js";import"./CompositeList-COyUQlrE.js";import"./useCompositeListItem-D0Rckanr.js";import"./usePositioner-2TKNVUWI.js";import"./DirectionContext-Byd0PSVg.js";import"./useAnchoredPopupScrollLock-CfO053qD.js";import"./clamp-DyuOe9kr.js";import"./ToolbarRootContext-BIeCjaT1.js";import"./composite-DrRmP47D.js";import"./CSPContext-DI9yyTIG.js";import"./sparkles-DXdAvAhC.js";import"./text-B0Y5mV-e.js";import"./useRender-UUjKcALz.js";import"./plus-DRjf5MrM.js";import"./book-open-zz7FYcj8.js";import"./book-DaRmo61o.js";import"./tokens-BZQlh9Nq.js";import"./tooltip-ifaTIxCy.js";import"./TooltipProvider-D6HmEtde.js";import"./store-Da_0VK7u.js";import"./safePolygon-Bn5ZXwCl.js";import"./useFocus-BghVD749.js";import"./usePopupHandleStore-B8Si4Gct.js";import"./FloatingPortalLite-C0ZzjZWB.js";import"./textarea-BZbayt6f.js";import"./menu-parts-CQYXWw0o.js";import"./chevron-right-LC-KugJw.js";import"./circle-sWoRAExo.js";import"./MenuSubmenuTrigger-D5tzsV3-.js";import"./useTriggerSwitchTransition-XPU3Ei6Z.js";import"./getHighlightReason-BTXwdn-y.js";import"./Separator-BVg8terN.js";import"./input-C_fyTPfz.js";import"./Input-CG5jyXt4.js";import"./MenuList-CwMlpP0m.js";import"./CompositeItem-BAoYv-GH.js";import"./useCompositeItem-DcFfIAhm.js";import"./useTriggerFocusGuards-DHGTsR0y.js";import"./filter-B44PwRyy.js";import"./stringifyLocale-BMPUsiav.js";import"./useInitialLiveRegionTextMutation-DRoPsCaj.js";const{expect:o,fn:y,userEvent:i,within:x}=__STORYBOOK_MODULE_TEST__,l={send:"Send message",stop:"Stop response",waiting:"Waiting for a response"},ht={title:"Design System Package/Patterns/AI Composer Controls",component:v,args:{labels:l,fill:"solid",iconSize:"large",onCancel:y(),onSubmit:y()},argTypes:{fill:{control:"inline-radio",options:["solid","gradient"]},iconSize:{control:"inline-radio",options:["default","medium","large"]},disabled:{control:"boolean"},isPending:{control:"boolean"},isSubmitting:{control:"boolean"}},parameters:{docs:{description:{component:"Use AIComposerAction for attachments, AIComposerAgentSelect for a controlled agent, and AIComposerSubmit for sending, waiting or stopping. Home uses the gradient fill and the default icon size. The host supplies translated labels, the available agents, and callbacks for uploads, sending and cancellation."}}}},d={},u={args:{isSubmitting:!0,fill:"gradient"}},g={args:{isPending:!0}};function P(){const[a,t]=m.useState(""),[p,r]=m.useState("formulation"),[n,s]=m.useState(!1),[c,S]=m.useState(""),f=m.useRef(null);function w(){!a.trim()||n||(s(!0),t(""))}return e.jsxs(R,{value:a,onValueChange:t,onSubmit:w,children:[e.jsx(E,{"aria-label":"Message",placeholder:"Ask a question"}),c&&e.jsx("div",{role:"status",children:c}),e.jsxs(k,{children:[e.jsx("input",{ref:f,hidden:!0,type:"file","aria-label":"Upload a file",onChange:h=>S(h.target.files?.[0]?.name??"")}),e.jsxs(D,{children:[e.jsx(A,{render:e.jsx(B,{kind:"attachment",label:"Attach files"})}),e.jsx(j,{align:"start",children:e.jsx(I,{onClick:()=>f.current?.click(),children:"Upload a file"})})]}),e.jsx(C,{label:"Select an agent",groupLabel:"Agents",value:p,onValueChange:r,options:[{value:"formulation",label:"Formulation"},{value:"regulatory",label:"Regulatory"},{value:"idea",label:"Idea"}]}),e.jsx(v,{labels:l,fill:"gradient",iconSize:"default",disabled:!a.trim(),isPending:n,onSubmit:w,onCancel:()=>s(!1)})]})]})}const b={render:()=>e.jsx(P,{}),play:async({canvasElement:a})=>{const t=x(a),p=x(a.ownerDocument.body),r=t.getByRole("textbox",{name:"Message"}),n=t.getByRole("button",{name:l.send});await o(n).toBeDisabled(),await i.type(r,"Draft a recipe"),await o(n).toBeEnabled(),a.ownerDocument.fonts&&await o(getComputedStyle(n).backgroundImage).toContain("linear-gradient("),await i.click(t.getByRole("button",{name:"Attach files"})),await o(await p.findByRole("menuitem",{name:"Upload a file"})).toBeVisible(),await i.keyboard("{Escape}");const s=t.getByRole("combobox",{name:"Select an agent"});await i.click(s),await i.click(await p.findByRole("option",{name:"Regulatory"})),await o(s).toHaveTextContent("Regulatory"),await o(r).toHaveValue("Draft a recipe"),await i.click(n);const c=await t.findByRole("button",{name:l.stop});await o(r).toHaveValue(""),await i.click(c),await o(t.getByRole("button",{name:l.send})).toBeDisabled()}};d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:"{}",...d.parameters?.docs?.source}}};u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
