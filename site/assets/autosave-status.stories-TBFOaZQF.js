import{j as a}from"./iframe-D1XMXMVg.js";/* empty css                      */import{u as d,q as l}from"./store-BLXhR-PB.js";import{B as v}from"./button-D8XjA_Do.js";import{A as c}from"./autosave-status-Avm-V1aw.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-CadwZyR6.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-BP4Gl953.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-BCQXbZ6y.js";import"./createLucideIcon-C-nU_vCi.js";import"./scale-Cijz0gKI.js";import"./flask-conical-CcyaiRSC.js";import"./square-pen-BzRq0p91.js";import"./index-CWvn8Jsc.js";import"./index-DAK15BAv.js";import"./index-Dgx1e_AB.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-BIbB64vR.js";import"./useRender-Dg6aJJUH.js";import"./useRenderElement-CzH-KrP4.js";import"./Indicator-B8EyvyGn.js";import"./cn-a2cGjBH1.js";import"./Button-DnWkI3qD.js";import"./useButton-BeMChHjb.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-Dl40CZxV.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-PjsXSpuq.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-BTRaANBh.js";import"./ReactStore-jRRQ5eer.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-D9EROIDD.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-BIJpsEso.js";import"./with-selector-DnKtfJPV.js";import"./FloatingRootStore-DLqzrfba.js";import"./useOpenChangeComplete-D_avQWjo.js";import"./useAnimationFrame-R6obB7eH.js";import"./useOnMount-C9eVuHz_.js";import"./useTimeout-COq3hpn1.js";import"./useTransitionStatus-BGY2iiZ7.js";import"./store-wdEjx9Hz.js";import"./useValueAsRef-CqCOhiDR.js";import"./useBaseUiId-BDcu4irX.js";import"./safePolygon-CBUAyNpU.js";import"./useFocus-WlOstvRH.js";import"./usePopupHandleStore-CpN6HX14.js";import"./FloatingPortalLite-Dusu2bd0.js";import"./usePositioner-Fs68_IoH.js";import"./DirectionContext-DPIK-gxx.js";import"./ProxyLoader-Tn6VgIdY.js";import"./numeric-defaults-wITmVIrV.js";import"./useTranslation-I92LU7vS.js";import"./circle-check-eaSYPHXW.js";import"./circle-alert-Dq4WyiFh.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ut={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
