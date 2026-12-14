import{j as a}from"./iframe-0dJlRYZZ.js";/* empty css                      */import{u as d,q as l}from"./store-DKYK2ryw.js";import{B as v}from"./button-CpHBDeAH.js";import{A as c}from"./autosave-status-wJniuvb9.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CjcJhPv5.js";import"./constants-_pE4wszD.js";import"./format-D17hqlaK.js";import"./enums-CV2EfxtC.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-CV6PzEd-.js";import"./createLucideIcon-CVjIjz0e.js";import"./scale-C9IZDSez.js";import"./flask-conical-BYgV4n8I.js";import"./square-pen-BF4y50C_.js";import"./index-CxaxU-Ku.js";import"./index-DS8CI1yP.js";import"./index-D8-ZDdEu.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-B3SIkUMr.js";import"./useRender-CR5RJLhi.js";import"./useRenderElement-CtfoaApe.js";import"./Indicator-nX8V-88i.js";import"./cn-a2cGjBH1.js";import"./Button-BTwk_0Wm.js";import"./useButton-BrDcSRri.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BUmkl9W7.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-CHPRFdzp.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-DFCcIL8q.js";import"./ReactStore-CQrjhIGv.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-Crp4-T2R.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-T_9edw3G.js";import"./constants-BV1HYWpt.js";import"./owner-CvMgaIeV.js";import"./index-BW83Wz31.js";import"./with-selector--FgN9Yh9.js";import"./FloatingRootStore-Cgbg79qz.js";import"./useOpenChangeComplete-CorKjXWM.js";import"./useAnimationFrame-CmnxM63w.js";import"./useOnMount-C0VX5Oeu.js";import"./useTimeout-9B4iuANR.js";import"./element-BwB3TpQJ.js";import"./useTransitionStatus-CnMSzv5o.js";import"./store-DEZ7v_so.js";import"./useValueAsRef-BSZ2Tzyv.js";import"./useBaseUiId-w07AeG6P.js";import"./safePolygon-DhbdgVEQ.js";import"./useFocus-D15sRn4d.js";import"./usePopupHandleStore-gn5uD9Tq.js";import"./FloatingPortalLite-C20-Omii.js";import"./usePositioner-DVoHLx5w.js";import"./DirectionContext-BLqdx_EC.js";import"./ProxyLoader-BaosKWAV.js";import"./numeric-defaults-Cin2B-GS.js";import"./useTranslation-Clinlfny.js";import"./circle-check-Bi3RWd-Z.js";import"./circle-alert-CtAJXWPr.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ht={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
}`,...s.parameters?.docs?.source}}};const _t=["Saving","Saved","Failed","StateJourney"];export{i as Failed,n as Saved,r as Saving,s as StateJourney,_t as __namedExportsOrder,Ht as default};
