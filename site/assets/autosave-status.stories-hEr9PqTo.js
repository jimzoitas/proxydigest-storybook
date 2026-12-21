import{j as a}from"./iframe-AF4kJqu_.js";/* empty css                      */import{u as d,q as l}from"./store-Bp5DlJxv.js";import{B as v}from"./button-DcyjcVEF.js";import{A as c}from"./autosave-status-vO5aZtV3.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-C9vkiX4k.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-ImzF5nCO.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CheTxkCo.js";import"./createLucideIcon-7ofEo0Wx.js";import"./scale-DLXRCLiJ.js";import"./flask-conical-CgcBKb0D.js";import"./square-pen-D8DYPuoX.js";import"./index-CYX22cGl.js";import"./index-C6pATyET.js";import"./index-DgB5QacE.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BuyekP_G.js";import"./useRender-tzuM8g60.js";import"./useRenderElement-CePFMshw.js";import"./Indicator-CDDTd32S.js";import"./cn-a2cGjBH1.js";import"./Button-C5SGN91Z.js";import"./useButton-CdyLbwzB.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-DQ0nsoyW.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-JQaY29g6.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-DMXQbBZk.js";import"./ReactStore-DTJ276Gr.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-DrmVkHel.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-CuqZce6E.js";import"./with-selector-CliHaLhg.js";import"./FloatingRootStore-D4bN_sdW.js";import"./useOpenChangeComplete-BRS0_6A_.js";import"./useAnimationFrame-Dok3afgw.js";import"./useOnMount-BozFzCOn.js";import"./useTimeout-cIPUXDOr.js";import"./useTransitionStatus-B3tct9_w.js";import"./store-H3Yt2u8L.js";import"./useValueAsRef-BmRHuvwe.js";import"./useBaseUiId-D0trDaS2.js";import"./safePolygon-BRgwKIJq.js";import"./useFocus-CCdP0r9U.js";import"./usePopupHandleStore-DFbUcDRj.js";import"./FloatingPortalLite-DckKG-34.js";import"./usePositioner-BRadm5rf.js";import"./DirectionContext-BZ2gYeFV.js";import"./ProxyLoader-CqFQoX1T.js";import"./numeric-defaults-BBH2NAi5.js";import"./useTranslation-CJ192kx3.js";import"./circle-check-DhKRnfCR.js";import"./circle-alert-Cvhk6TNT.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ut={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "loading"
          }
        }
      }
    }
  }
}`,...r.parameters?.docs?.source}}};n.parameters={...n.parameters,docs:{...n.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "success"
          }
        }
      }
    }
  }
}`,...n.parameters?.docs?.source}}};i.parameters={...i.parameters,docs:{...i.parameters?.docs,source:{originalSource:`{
  parameters: {
    store: {
      preloadedState: {
        ui: {
          showUpdateState: {
            formula: "error"
          }
        }
      }
    }
  }
}`,...i.parameters?.docs?.source}}};s.parameters={...s.parameters,docs:{...s.parameters?.docs,source:{originalSource:`{
  render: () => <SaveJourney />,
  play: async ({
    canvasElement
  }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", {
      name: "loading"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saving…");
    await userEvent.click(canvas.getByRole("button", {
      name: "success"
    }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Saved");
    await userEvent.click(canvas.getByRole("button", {
      name: "error"
    }));
    const details = canvas.getByRole("button", {
      name: "Save failed. Show details"
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await userEvent.tab({
      shift: true
    });
    await expect(await within(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required");
    await userEvent.keyboard("{Escape}");
    await expect(details).toHaveFocus();
  }
}`,...s.parameters?.docs?.source}}};const Ht=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,Ht as __namedExportsOrder,Ut as default};
