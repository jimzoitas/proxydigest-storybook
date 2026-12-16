import{j as a}from"./iframe-DB1jACKI.js";/* empty css                      */import{u as d,q as l}from"./store-DA4Y6qsk.js";import{B as v}from"./button-C-6csnwt.js";import{A as c}from"./autosave-status-ApO1VOvm.js";import"./preload-helper-PPVm8Dsz.js";import"./index-BQtWxsvZ.js";import"./helpers-BajpFFv9.js";import"./constants-_pE4wszD.js";import"./format-D69T2INk.js";import"./enums-DXamingg.js";import"./schemas-C5jySIcZ.js";import"./lightbulb-DMBjiea2.js";import"./createLucideIcon-BELevFOz.js";import"./scale-4uqQwekD.js";import"./flask-conical-DU_9YnUR.js";import"./square-pen-BpqWaOj_.js";import"./index-Db52X45j.js";import"./index-CF6P66qM.js";import"./index-DLJds-SL.js";import"./comparison-chart-palette-_CWBs03y.js";import"./resolved-token-value-FJX-5wiF.js";import"./nutritionInfo.constants-D8rbvAEt.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./slot-DdlWe0cK.js";import"./useRender-GUUkZQ3s.js";import"./useRenderElement-DV94N1za.js";import"./Indicator-B27i-g5H.js";import"./cn-a2cGjBH1.js";import"./Button-3RtCF4GW.js";import"./useButton-C2xU1xaP.js";import"./floating-ui.utils.dom-D5l3PkOu.js";import"./useIsoLayoutEffect-BIdXnrGE.js";import"./formatErrorMessage-ChoxhDD1.js";import"./loader-circle-Oj-lvnsK.js";import"./utils-M6QGW1UD.js";import"./TooltipProvider-DC4UeEgD.js";import"./ReactStore-DTIa0gq2.js";import"./addEventListener-C7Nm7Zds.js";import"./reason-parts-BbrdaB8F.js";import"./visuallyHidden-BsIGJQ4u.js";import"./composite-BC1XFNjJ.js";import"./constants-BPAOrX0T.js";import"./element-Dy7Qetp6.js";import"./index-DgYh1FnP.js";import"./with-selector-1JxoSEai.js";import"./FloatingRootStore--LUGtixD.js";import"./useOpenChangeComplete-DBrFdafb.js";import"./useAnimationFrame-B6p2IlV2.js";import"./useOnMount-DIdLK7j7.js";import"./useTimeout-DjbdSKQy.js";import"./useTransitionStatus-6_pzLKnk.js";import"./store-Ba86JWYk.js";import"./useValueAsRef-D4Drpnuv.js";import"./useBaseUiId-BW76iwe0.js";import"./safePolygon-DhY_Tslt.js";import"./useFocus-Da26qj62.js";import"./usePopupHandleStore-CtSwnvcY.js";import"./FloatingPortalLite-Do-gFEHF.js";import"./usePositioner-DcLHBHIU.js";import"./DirectionContext-DcGCmC4x.js";import"./ProxyLoader-CFOlIrdz.js";import"./numeric-defaults-DSEJjs7i.js";import"./useTranslation-CZ4MdD_0.js";import"./circle-check-DLwSlo8j.js";import"./circle-alert-GVjkeVb4.js";const{expect:o,userEvent:e,within:m}=__STORYBOOK_MODULE_TEST__,Ut={title:"Patterns/Autosave",tags:["autodocs"],id:"proxy-reusables-autosavestatus",component:c,args:{entityKey:"formula"},parameters:{store:{preloadedState:{ui:{showUpdateErrors:{formula:["Recipe name is required","Select at least one ingredient"]}}}}}};function S(){const p=d();return a.jsxs("section",{className:"pf-story-stack","aria-label":"Recipe save feedback",children:[a.jsxs("div",{className:"pf-story-toolbar",children:[a.jsx("span",{children:"Oat drink"}),a.jsx(c,{entityKey:"formula"})]}),a.jsx("div",{className:"pf-story-wrapping-actions",children:["loading","success","error","idle"].map(t=>a.jsx(v,{variant:"outline",onClick:()=>p(l({key:"formula",value:t})),children:t},t))})]})}const r={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"loading"}}}}}},n={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"success"}}}}}},i={parameters:{store:{preloadedState:{ui:{showUpdateState:{formula:"error"}}}}}},s={render:()=>a.jsx(S,{}),play:async({canvasElement:p})=>{const t=m(p);await e.click(t.getByRole("button",{name:"loading"})),await o(t.getByRole("status")).toHaveTextContent("Saving…"),await e.click(t.getByRole("button",{name:"success"})),await o(t.getByRole("status")).toHaveTextContent("Saved"),await e.click(t.getByRole("button",{name:"error"}));const u=t.getByRole("button",{name:"Save failed. Show details"});await e.tab({shift:!0}),await e.tab({shift:!0}),await e.tab({shift:!0}),await o(await m(document.body).findByRole("tooltip")).toHaveTextContent("Recipe name is required"),await e.keyboard("{Escape}"),await o(u).toHaveFocus()}};r.parameters={...r.parameters,docs:{...r.parameters?.docs,source:{originalSource:`{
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
